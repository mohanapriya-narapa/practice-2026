export default function PaginationControls({currentPage,totalPages, onPageChange}){
    const pages=[];
    for(let page=1;page<=totalPages;page++)
    {
        pages.push(page);
    }
    return (<div>
    <button disabled={currentPage<=1} onClick={()=>onPageChange(currentPage-1)}>
Back
    </button>
{pages.map(page => (
    <button key={page} type="button" disabled={page==currentPage} onClick={()=>onPageChange(page)}> 
{page}
    </button>
))}
    <button disabled={currentPage>=totalPages} onClick={()=>onPageChange(currentPage+1)}>
Next
    </button>
    </div>);
}