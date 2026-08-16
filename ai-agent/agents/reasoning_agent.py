from agents.query_agent import query_agent
from llm import llm
from tools import execute_tool


class ReasoningAgent:

    def __init__(self):

        # ========================================================
        # CONVERSATION MEMORY
        # ========================================================

        self.last_tool = None
        self.last_data = None
        self.last_question = None

    # ============================================================
    # RESOLVE FOLLOW-UP QUESTION
    # ============================================================

    def resolve_follow_up(self, question: str):

        text = question.lower().strip()

        if not self.last_tool:
            return None

        # ========================================================
        # HIGHEST
        # ========================================================

        if any(
            phrase in text
            for phrase in [
                "which is highest",
                "which is the highest",
                "what is highest",
                "what is the highest",
                "which has highest",
                "which has the highest",
                "who has highest",
                "who has the highest",
                "which is best",
                "what is best",
                "who is best",
            ]
        ):

            mapping = {

                # ------------------------------------------------
                # REGION
                # ------------------------------------------------

                "sales_by_region":
                    "highest_sales_region",

                "profit_by_region":
                    "highest_profit_region",

                "orders_by_region":
                    "highest_orders_region",

                # ------------------------------------------------
                # CATEGORY
                # ------------------------------------------------

                "sales_by_category":
                    "highest_sales_category",

                "profit_by_category":
                    "highest_profit_category",

                "orders_by_category":
                    "highest_orders_category",

                # ------------------------------------------------
                # SUBCATEGORY
                # ------------------------------------------------

                "sales_by_subcategory":
                    "highest_sales_subcategory",

                "profit_by_subcategory":
                    "highest_profit_subcategory",

                # ------------------------------------------------
                # MONTH
                # ------------------------------------------------

                "monthly_revenue":
                    "highest_revenue_month",

                "monthly_sales":
                    "highest_sales_month",

                "monthly_profit":
                    "highest_profit_month",

                "monthly_orders":
                    "highest_orders_month",

                # ------------------------------------------------
                # YEAR
                # ------------------------------------------------

                "yearly_revenue":
                    "highest_revenue_year",

                "yearly_profit":
                    "highest_profit_year",

                # ------------------------------------------------
                # PRODUCT
                # ------------------------------------------------

                "top_products":
                    "top_products",

                # ------------------------------------------------
                # CUSTOMER
                # ------------------------------------------------

                "top_customers":
                    "top_customers",
            }

            return mapping.get(
                self.last_tool,
                self.last_tool,
            )

        # ========================================================
        # LOWEST
        # ========================================================

        if any(
            phrase in text
            for phrase in [
                "which is lowest",
                "which is the lowest",
                "what is lowest",
                "what is the lowest",
                "which has lowest",
                "which has the lowest",
                "who has lowest",
                "who has the lowest",
                "which is worst",
                "what is worst",
                "who is worst",
            ]
        ):

            mapping = {

                # ------------------------------------------------
                # REGION
                # ------------------------------------------------

                "sales_by_region":
                    "lowest_sales_region",

                "profit_by_region":
                    "lowest_profit_region",

                "orders_by_region":
                    "lowest_orders_region",

                # ------------------------------------------------
                # CATEGORY
                # ------------------------------------------------

                "sales_by_category":
                    "lowest_sales_category",

                "profit_by_category":
                    "lowest_profit_category",

                "orders_by_category":
                    "lowest_orders_category",

                # ------------------------------------------------
                # SUBCATEGORY
                # ------------------------------------------------

                "sales_by_subcategory":
                    "lowest_sales_subcategory",

                "profit_by_subcategory":
                    "lowest_profit_subcategory",

                # ------------------------------------------------
                # MONTH
                # ------------------------------------------------

                "monthly_revenue":
                    "lowest_revenue_month",

                "monthly_sales":
                    "lowest_sales_month",

                "monthly_profit":
                    "lowest_profit_month",

                # ------------------------------------------------
                # YEAR
                # ------------------------------------------------

                "yearly_revenue":
                    "lowest_revenue_year",

                "yearly_profit":
                    "lowest_profit_year",
            }

            return mapping.get(
                self.last_tool,
                self.last_tool,
            )

        # ========================================================
        # SHOW / GIVE PREVIOUS RESULT
        # ========================================================

        if any(
            phrase in text
            for phrase in [
                "give it",
                "give me that",
                "show it",
                "show me that",
                "show me",
                "give me",
                "display it",
                "display that",
            ]
        ):

            return self.last_tool

        # ========================================================
        # DEFAULT FOLLOW-UP
        # ========================================================

        return self.last_tool

    # ============================================================
    # PROCESS QUESTION
    # ============================================================

    async def process(
        self,
        question: str
    ):

        # ========================================================
        # CLASSIFY
        # ========================================================

        tool_name = query_agent.classify(
            question
        )

        # ========================================================
        # FOLLOW-UP
        # ========================================================

        if tool_name == "follow_up":

            if not self.last_tool:

                return {
                    "answer":
                        "Please ask an analytics question first.",

                    "tool_used":
                        "follow_up",

                    "data":
                        [],
                }

            resolved_tool = self.resolve_follow_up(
                question
            )

            if resolved_tool:

                tool_name = resolved_tool

        # ========================================================
        # EXECUTE TOOL
        # ========================================================

        try:

            data = await execute_tool(
                tool_name,
                question
            )

        except TypeError:

            data = await execute_tool(
                tool_name
            )

        except Exception as exc:

            print(
                "Reasoning Agent error:",
                repr(exc)
            )

            return {
                "answer":
                    "Unable to process the analytics request.",

                "tool_used":
                    tool_name,

                "data":
                    [],
            }

        # ========================================================
        # SAVE CONTEXT
        # ========================================================

        self.last_tool = tool_name
        self.last_data = data
        self.last_question = question

        # ========================================================
        # GENERATE ANSWER
        # ========================================================

        answer = llm.generate(
            question,
            data
        )

        # ========================================================
        # RETURN
        # ========================================================

        return {

            "answer":
                answer,

            "tool_used":
                tool_name,

            "data":
                data,
        }


reasoning_agent = ReasoningAgent()