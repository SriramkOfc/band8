# Runs the LangChain/LangGraph claims against a real install (no API key needed).
import operator
from typing import Annotated, TypedDict
from langchain.agents import create_agent
from langchain.tools import tool
import inspect; p=inspect.signature(create_agent).parameters; print('create_agent', [k in p for k in('system_prompt','response_format','checkpointer')])
from langgraph.graph import StateGraph,START,END
from langgraph.types import interrupt,Command,Send
from langgraph.checkpoint.memory import InMemorySaver
from langgraph.errors import InvalidUpdateError
class S(TypedDict): foo:int
b=StateGraph(S);b.add_node('a',lambda s:{'foo':1});b.add_node('b',lambda s:{'foo':2});b.add_edge(START,'a');b.add_edge(START,'b')
try: b.compile().invoke({'foo':0}); print('no error')
except InvalidUpdateError: print('parallel write -> InvalidUpdateError')
n=[]
def node(s): n.append(1); return {'foo':interrupt('ok?')}
g=StateGraph(S);g.add_node('n',node);g.add_edge(START,'n');g=g.compile(checkpointer=InMemorySaver())
c={'configurable':{'thread_id':'1'}};g.invoke({'foo':0},c);r=g.invoke(Command(resume=7),c);print('resume',r,'node ran',len(n))
class R(TypedDict): docs:list; res:Annotated[list,operator.add]
g=StateGraph(R);g.add_node('grade',lambda s:{'res':[s['doc']]});g.add_conditional_edges(START,lambda s:[Send('grade',{'doc':d}) for d in s['docs']],['grade']);print('send',g.compile().invoke({'docs':[1,2],'res':[]}))
g=StateGraph(S);g.add_node('t',lambda s:Command(update={'foo':5},goto='z'),destinations=('z',));g.add_node('z',lambda s:{'foo':s['foo']+1});g.add_edge(START,'t');print('command',g.compile().invoke({'foo':0}))
