import Product from './product';


function ProductTab(){
    let options = ["flipkart","amazo","alibaba"];
    return(
        <>
        <Product title="phone" price="30000"  option={options}/>
        <Product title="car" price="200000" option={options} />
        <Product title="pen" price="20" option= {options}/>
        
        </>
    )
}

export default ProductTab;