from agents.query_agent import query_agent
from llm import llm
from tools import execute_tool


class ReasoningAgent:

    async def process(
        self,
        question: str
    ):

        # ---------------------------------
        # Classify the user question
        # ---------------------------------
        tool_name = query_agent.classify(
            question
        )

        # ---------------------------------
        # Execute the appropriate tool
        #
        # Pass the question as well so that
        # the tool can generate the correct
        # dataset/query.
        # ---------------------------------
        try:
            data = await execute_tool(
                tool_name,
                question
            )

        except TypeError:
            # Backward compatibility with
            # your existing execute_tool()
            # if it currently accepts only
            # tool_name.
            data = await execute_tool(
                tool_name
            )

        # ---------------------------------
        # Generate natural-language answer
        # ---------------------------------
        answer = llm.generate(
            question,
            data
        )

        return {
            "answer": answer,
            "tool_used": tool_name,
            "data": data,
        }


reasoning_agent = ReasoningAgent()
