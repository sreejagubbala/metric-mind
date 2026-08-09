from agents.query_agent import query_agent
from llm import llm
from tools import execute_tool


class ReasoningAgent:

    async def process(
        self,
        question: str
    ):

        tool_name = query_agent.classify(
            question
        )

        data = await execute_tool(
            tool_name
        )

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