import {useState} from "react";
export default function SignupForm() {
    const [email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const [success, setSuccess]=useState(false);
    function handleSubmit(e){
        e.preventDefault();
        setSuccess(true);
    }
    return (<form onSubmit={handleSubmit}>
        <h1>Sign Up</h1>
<div>
<input placeholder ="email" value={email} onChange={(e)=>setEmail(e.target.value)}>
</input>
</div>
<div>
<input placeholder ="password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)}>
</input>
</div>
<button type="submit">Submit</button>
{success && <p>Form is valid!</p>}
    </form>);
}