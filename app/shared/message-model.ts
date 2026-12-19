// Only the visible snippets in design/message.svg. Not actual seller correspondence.
export type MessageFilter="All"|"Read"|"Unread";
export type DemoThread={id:string;store:string;asset:number;time:string;snippet:string;unread:boolean};
export const MESSAGE_FILTERS=["All","Read","Unread"] as const;
export const MESSAGE_FIXTURE:readonly DemoThread[]=[
 {id:"adidas",store:"Adidas Official Store",asset:0,time:"10:41 AM",snippet:"Your order is being shipped. Please wait for confirm...",unread:true},
 {id:"new-balance",store:"New Balance Official Store",asset:2,time:"Yesterday",snippet:"Your order failed to ship. Please check your shippin...",unread:false},
 {id:"converse",store:"Convers Official Store",asset:3,time:"5 days ago",snippet:"Your order has been reshipped. Monitor its status o...",unread:false},
 {id:"piero",store:"Piero Official Store",asset:5,time:"One week ago",snippet:"Your order is delayed. Our team is reprocessing you...",unread:true},
 {id:"vans",store:"Vans Official Store",asset:4,time:"3/10/2025",snippet:"The courier could not find the recipient at your addr...",unread:true},
];
export function unreadCount(threads:readonly DemoThread[]){return threads.filter(t=>t.unread).length;}
export function filterThreads(threads:readonly DemoThread[],filter:MessageFilter,query:string){
 const term=query.trim().toLowerCase();
 return threads.filter(t=>(filter==="All"||(filter==="Unread"?t.unread:!t.unread))&&t.store.toLowerCase().includes(term));
}
export function markThreads(threads:readonly DemoThread[],ids:readonly string[],unread:boolean):readonly DemoThread[]{
 const keys=new Set(ids);
 return threads.map(t=>keys.has(t.id)&&t.unread!==unread?{...t,unread}:t);
}
export const MESSAGE_DRAFT_LIMIT=500;
export function validateMessageDraft(text:string):string|null{
 if(!text.trim())return "Write a sample draft first.";
 if(text.length>MESSAGE_DRAFT_LIMIT)return "Draft is too long.";
 return null;
}
