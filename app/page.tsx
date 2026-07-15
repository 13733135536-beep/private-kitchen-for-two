"use client";
import { FormEvent, useMemo, useState } from "react";

type Dish={id:number;name:string;desc:string;price:number;category:string;emoji:string;available:boolean};
type Cart=Record<number,number>;
const starter:Dish[]=[
 {id:1,name:"宝宝牌番茄炒蛋",desc:"酸甜浓郁，配一大碗米饭",price:12,category:"招牌菜",emoji:"🍅",available:true},
 {id:2,name:"爱心煎蛋吐司",desc:"今天的蛋也是爱心形状",price:8,category:"早餐",emoji:"🍳",available:true},
 {id:3,name:"抱抱牌红烧肉",desc:"慢慢炖到软糯，超级下饭",price:18,category:"招牌菜",emoji:"🥘",available:true},
 {id:4,name:"不生气柠檬茶",desc:"喝完这一杯，烦恼清零",price:6,category:"饮品",emoji:"🍋",available:true},
 {id:5,name:"草莓心动蛋糕",desc:"甜度刚好，心动加倍",price:10,category:"甜品",emoji:"🍰",available:true},
];
const cats=["全部","招牌菜","早餐","饮品","甜品"];
export default function Home(){
 const [role,setRole]=useState<"customer"|"owner">("customer");const [dishes,setDishes]=useState(starter);const [cat,setCat]=useState("全部");const [cart,setCart]=useState<Cart>({});const [drawer,setDrawer]=useState(false);const [addOpen,setAddOpen]=useState(false);const [note,setNote]=useState("");const [orders,setOrders]=useState<{id:number;items:string;total:number;note:string;status:string}[]>([]);const [toast,setToast]=useState("");
 const filtered=dishes.filter(d=>d.available&&(cat==="全部"||d.category===cat));
 const count=Object.values(cart).reduce((a,b)=>a+b,0);const total=useMemo(()=>dishes.reduce((sum,d)=>sum+(cart[d.id]||0)*d.price,0),[cart,dishes]);
 function flash(s:string){setToast(s);setTimeout(()=>setToast(""),2200)}
 function qty(id:number,n:number){setCart(c=>({...c,[id]:Math.max(0,(c[id]||0)+n)}))}
 function submitOrder(){if(!count)return;const items=dishes.filter(d=>cart[d.id]).map(d=>`${d.name} ×${cart[d.id]}`).join("、");setOrders(o=>[{id:Date.now(),items,total,note,status:"待接单"},...o]);setCart({});setDrawer(false);setNote("");flash("下单成功，店主已经收到啦 💌")}
 function addDish(e:FormEvent<HTMLFormElement>){e.preventDefault();const f=new FormData(e.currentTarget);setDishes(d=>[...d,{id:Date.now(),name:String(f.get("name")),desc:String(f.get("desc")),price:Number(f.get("price")),category:String(f.get("category")),emoji:String(f.get("emoji"))||"🍽️",available:true}]);setAddOpen(false);flash("新菜已经上架 ✨")}
 return <main>{toast&&<div className="toast">{toast}</div>}
  <header><div className="brand"><i>♥</i><div><b>只为你开的小饭馆</b><small>PRIVATE KITCHEN FOR TWO</small></div></div><div className="role"><button className={role==="customer"?"on":""} onClick={()=>setRole("customer")}>我是顾客</button><button className={role==="owner"?"on":""} onClick={()=>setRole("owner")}>我是店主</button></div><button className="bell">♡ <span>{role==="customer"?count:orders.filter(o=>o.status!=="已完成").length}</span></button></header>
  {role==="customer"?<>
   <section className="welcome"><div><p>晚安，今天辛苦啦</p><h1>想吃什么，<br/><em>尽管点。</em></h1><span>本店主厨：你最喜欢的人 · 今日营业中</span></div><div className="chef"><div>🧑🏻‍🍳</div><b>“今天也要好好吃饭呀”</b></div></section>
   <div className="customer-layout"><aside><p>今晚菜单</p>{cats.map(c=><button key={c} onClick={()=>setCat(c)} className={cat===c?"active":""}>{c}<span>→</span></button>)}<div className="hours"><b>今日营业</b><small>18:00 — 22:30</small><i>● 可以点单</i></div></aside>
   <section className="menu"><div className="menu-head"><div><p>TONIGHT'S MENU</p><h2>{cat==="全部"?"今天想吃点什么？":cat}</h2></div><span>{filtered.length} 道菜品</span></div><div className="dish-grid">{filtered.map(d=><article key={d.id}><div className="food"><span>{d.emoji}</span><i>{d.category}</i></div><div className="dish-info"><h3>{d.name}</h3><p>{d.desc}</p><div><b>♥ {d.price}</b>{cart[d.id]?<div className="stepper"><button onClick={()=>qty(d.id,-1)}>−</button><span>{cart[d.id]}</span><button onClick={()=>qty(d.id,1)}>＋</button></div>:<button className="add" onClick={()=>qty(d.id,1)}>＋</button>}</div></div></article>)}</div></section></div>
   {count>0&&<button className="cart-bar" onClick={()=>setDrawer(true)}><span>{count}</span><div><small>已选 {count} 份心意</small><b>合计 ♥ {total}</b></div><i>去下单 →</i></button>}
   {drawer&&<div className="overlay" onClick={()=>setDrawer(false)}><section className="drawer" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setDrawer(false)}>×</button><p>MY ORDER</p><h2>给店主的小纸条</h2>{dishes.filter(d=>cart[d.id]).map(d=><div className="cart-row" key={d.id}><span>{d.emoji}</span><div><b>{d.name}</b><small>♥ {d.price} × {cart[d.id]}</small></div><div className="stepper"><button onClick={()=>qty(d.id,-1)}>−</button><span>{cart[d.id]}</span><button onClick={()=>qty(d.id,1)}>＋</button></div></div>)}<textarea value={note} onChange={e=>setNote(e.target.value)} placeholder="例如：不要香菜，想要一个抱抱……"/><div className="sum"><span>本次心意合计</span><b>♥ {total}</b></div><button className="order-btn" onClick={submitOrder}>确认下单 · 等待投喂</button></section></div>}
  </>:<>
   <section className="owner-top"><div><p>KITCHEN CONTROL</p><h1>今天想给 TA<br/>做点什么？</h1><span>把爱写进菜单里，等一张专属订单。</span></div><button onClick={()=>setAddOpen(true)}>＋ 上一道新菜</button></section>
   <section className="owner-body"><div className="manage"><div className="manage-head"><div><p>MENU MANAGEMENT</p><h2>我的菜单</h2></div><span>{dishes.filter(d=>d.available).length} 道供应中</span></div>{dishes.map(d=><div className="manage-row" key={d.id}><span className="mini-food">{d.emoji}</span><div><b>{d.name}</b><small>{d.category} · ♥ {d.price}</small></div><label><input type="checkbox" checked={d.available} onChange={()=>setDishes(ds=>ds.map(x=>x.id===d.id?{...x,available:!x.available}:x))}/><i></i><span>{d.available?"供应中":"已售罄"}</span></label><button className="delete" onClick={()=>setDishes(ds=>ds.filter(x=>x.id!==d.id))}>×</button></div>)}</div>
   <div className="orders"><div className="manage-head"><div><p>LOVE ORDERS</p><h2>TA 的订单</h2></div><span>{orders.length} 单</span></div>{orders.length===0?<div className="empty">💌<b>还没有新订单</b><span>菜单已经准备好，等 TA 来点菜吧</span></div>:orders.map(o=><article className="order-card" key={o.id}><div><b>订单 #{String(o.id).slice(-4)}</b><span className={`status ${o.status}`}>{o.status}</span></div><p>{o.items}</p>{o.note&&<blockquote>“{o.note}”</blockquote>}<div><b>♥ {o.total}</b><button onClick={()=>setOrders(os=>os.map(x=>x.id===o.id?{...x,status:x.status==="待接单"?"制作中":x.status==="制作中"?"已完成":"已完成"}:x))}>{o.status==="待接单"?"接单开始做":o.status==="制作中"?"通知 TA 开饭":"已完成 ✓"}</button></div></article>)}</div></section>
   {addOpen&&<div className="overlay"><form className="modal" onSubmit={addDish}><button type="button" className="close" onClick={()=>setAddOpen(false)}>×</button><p>NEW DISH</p><h2>上一道爱的料理</h2><label>菜名<input name="name" required placeholder="例如：晚安小馄饨"/></label><div className="two"><label>爱心价<input name="price" required type="number" min="0" placeholder="12"/></label><label>分类<select name="category">{cats.slice(1).map(c=><option key={c}>{c}</option>)}</select></label></div><label>菜品描述<input name="desc" required placeholder="写一句专属介绍"/></label><label>代表图案<input name="emoji" placeholder="🍜" maxLength={4}/></label><button className="order-btn">确认上架</button></form></div>}
  </>}
  <footer>只为你开的小饭馆 <span>♥</span> 好好吃饭，好好相爱</footer>
 </main>
}
