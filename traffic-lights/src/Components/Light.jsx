export default function Light({color, isActive}){
    return(<>
    <div style={{width:"60px",height:"60px", borderRadius:"50%", backgroundColor:color, opacity:isActive?1:0.2 }}
    >

    </div>
    </>);
}