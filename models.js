(function(root){
  'use strict';
  const assert = (condition, message) => { if (!condition) throw new Error(message); };
  const integer = (n) => Number.isSafeInteger(n) && n >= 0;
  class Product {
    constructor({id,name,category,price,stock,icon='🥐'}) {
      assert(typeof id==='string' && id && typeof name==='string' && name.trim() && typeof category==='string' && category, 'Invalid product');
      assert(integer(price)&&price>0&&integer(stock), 'Price and stock must be valid non-negative integers');
      Object.assign(this,{id,name,category,price,stock,icon});
    }
  }
  class Inventory {
    constructor(products){this.products=new Map(products.map(p=>[p.id,new Product(p)]));}
    get(id){const p=this.products.get(id);assert(p,'Product not found');return p;}
    all(){return [...this.products.values()];}
    setStock(id,quantity){assert(integer(quantity),'Enter a valid whole number');this.get(id).stock=quantity;}
    deduct(lines){for(const l of lines)assert(this.get(l.id).stock>=l.quantity,'Insufficient stock');for(const l of lines)this.get(l.id).stock-=l.quantity;}
  }
  class Cart {
    constructor(inventory){this.inventory=inventory;this.quantities=new Map();}
    set(id,quantity){assert(integer(quantity),'Invalid quantity');assert(quantity<=this.inventory.get(id).stock,'Not enough stock');if(quantity===0)this.quantities.delete(id);else this.quantities.set(id,quantity);}
    add(id){this.set(id,(this.quantities.get(id)||0)+1);}
    clear(){this.quantities.clear();}
    lines(){return [...this.quantities].map(([id,quantity])=>{const p=this.inventory.get(id);return {id,name:p.name,price:p.price,quantity,total:p.price*quantity};});}
    get subtotal(){return this.lines().reduce((a,l)=>a+l.total,0);}
    get count(){return [...this.quantities.values()].reduce((a,n)=>a+n,0);}
  }
  class BakeryPOS {
    constructor(products,sales=[]){this.inventory=new Inventory(products);this.cart=new Cart(this.inventory);this.sales=sales.map(s=>({...s,lines:s.lines.map(l=>({...l}))}));}
    checkout(method,tendered=0){
      assert(['Cash','Card'].includes(method),'Select a payment method');
      const lines=this.cart.lines();assert(lines.length,'Add an item first');const total=this.cart.subtotal;
      assert(method==='Card'||(integer(tendered)&&tendered>=total),'Cash received is less than the total');
      const sale={id:'BS-'+String(this.sales.length+1).padStart(4,'0'),date:new Date().toISOString(),lines,total,method,tendered:method==='Card'?total:tendered,change:method==='Card'?0:tendered-total};
      this.inventory.deduct(lines);this.sales.push(sale);this.cart.clear();return sale;
    }
    updateStock(id,quantity){assert(quantity>=(this.cart.quantities.get(id)||0),'Stock cannot be below the quantity in the current basket');this.inventory.setStock(id,quantity);}
    summary(sales=this.sales){const revenue=sales.reduce((a,s)=>a+s.total,0);return {revenue,orders:sales.length,items:sales.reduce((a,s)=>a+s.lines.reduce((b,l)=>b+l.quantity,0),0),average:sales.length?Math.round(revenue/sales.length):0};}
    snapshot(){return {products:this.inventory.all(),sales:this.sales};}
  }
  const seed = [
    {id:'P01',name:'Butter croissant',category:'Pastries',price:195,stock:24,icon:'🥐'},
    {id:'P02',name:'Pain au chocolat',category:'Pastries',price:245,stock:18,icon:'🍫'},
    {id:'P03',name:'Cinnamon roll',category:'Pastries',price:295,stock:12,icon:'🌀'},
    {id:'P04',name:'Sourdough loaf',category:'Bread',price:425,stock:10,icon:'🍞'},
    {id:'P05',name:'French baguette',category:'Bread',price:225,stock:14,icon:'🥖'},
    {id:'P06',name:'Chocolate brownie',category:'Cakes',price:275,stock:16,icon:'🍫'},
    {id:'P07',name:'Victoria sponge',category:'Cakes',price:350,stock:8,icon:'🍰'},
    {id:'P08',name:'Blueberry muffin',category:'Cakes',price:265,stock:4,icon:'🧁'},
    {id:'P09',name:'Chocolate cookie',category:'Cookies',price:185,stock:20,icon:'🍪'},
    {id:'P10',name:'Oat & raisin cookie',category:'Cookies',price:185,stock:12,icon:'🍪'},
    {id:'P11',name:'Flat white',category:'Drinks',price:320,stock:30,icon:'☕'},
    {id:'P12',name:'Orange juice',category:'Drinks',price:275,stock:15,icon:'🍊'}
  ];
  const api={Product,Inventory,Cart,BakeryPOS,seed};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.Bakery=api;
})(typeof globalThis!=='undefined'?globalThis:this);
