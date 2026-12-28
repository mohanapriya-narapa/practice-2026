import {useState} from 'react'
import PaginationControls from './PaginationControls';
export default function Pagination({products, pageSize}){
   

    const [currentPage, setCurrentPage]=useState(1);
        const startIndex=(currentPage-1)*pageSize;
    const totalPages= products.length/pageSize;
    const visibleProducts=products.slice(startIndex, startIndex+pageSize);
    return (
        <section>
            <h1>Products</h1>
            <ul>
                {
                    visibleProducts.map((product) => (
                        <li key={product}>{product}</li>
                    ))
                }
             </ul>
            <PaginationControls currentPage ={currentPage} totalPages={totalPages} onPageChange={setCurrentPage}>

            </PaginationControls>
        </section>

    );}