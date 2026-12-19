export function ShopImage({name,width,height,variants,sizes,group="home",alt="",className,priority=false,lazy=false}: {
  name:string;group?:"home"|"explore"|"store"|"product"|"wishlist"|"cart"|"checkout"|"review"|"profile";width:number;height:number;variants:readonly number[];sizes:string;alt?:string;className?:string;priority?:boolean;lazy?:boolean;
}) {
  const base="/generated/"+group+"/"+name+"-";
  // The original crops are generated as local responsive WebP files at build time.
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={className} src={base+variants[0]+".webp"} srcSet={variants.map(v=>base+v+".webp "+v+"w").join(", ")} sizes={sizes} width={width} height={height} alt={alt} decoding="async" loading={lazy?"lazy":"eager"} fetchPriority={priority?"high":undefined} />;
}
