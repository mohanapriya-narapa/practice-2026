
export default function Modal({onClose}){
    return (
    <div className="modal-overlay">
<div className="modal-box">
    <h2>Hello, I'm a Modal!</h2>
    <p>This is a popup modal</p>
    <button onClick={onClose}>Close</button>
    </div>
</div>
    );
}