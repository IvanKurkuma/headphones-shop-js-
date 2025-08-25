
const headerStore = document.querySelector('header');
const tabs = document.querySelectorAll('.button_str');
const korsina=document.querySelector('.korsina')



headerStore.insertAdjacentElement('afterend', goods())
addInCart();

tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
        tabs.forEach((tab_) => {
            if (tab_.classList.contains('active')) {
                tab.classList.toggle('active');
                tab_.classList.toggle('active');
            }
        });

        const oldContent = document.querySelector('[data-conteiner="true"]');
        if (oldContent) {
            oldContent.remove();
        }

        if (tab.classList.contains('tovar') && tab.classList.contains('active')) {
            headerStore.insertAdjacentElement('afterend', goods());

        } else if (tab.classList.contains('korsina') && tab.classList.contains('active')) {
            headerStore.insertAdjacentElement('afterend', cart());
        }

        addInCart();
        deleteOneCart()
    });
});


function goods(){

    const main=document.createElement('main');
    main.dataset.conteiner='true'

    for(let i=0; i<GOODS.length; i++){
        let object=GOODS[i];
        main.insertAdjacentHTML('afterbegin', `
            <div class="anketa">
                <img class="img" src="${object.imgSrc}" alt="здесь должно было быть фото товара">
                <span class="name_good">${object.name}</span>
                <p class="price">${object.price}</p>
                <button class="button_to_korsina"
                data-to-cart="button"
                data-name="${object.name}"
                data-price="${object.price}"
                >В корзину</button>
            </div>
            `)
    }

    return main;

}


function resetCart(){
    if(korsina.classList.contains('active')){
        const oldCart=document.querySelector('[data-conteiner="true"]');
        oldCart.remove();
        headerStore.insertAdjacentElement('afterend', cart());
    }
    addInCart();
    deleteOneCart()
}
let goodsToCart=[];

function addInCart(){
    
    const buttonsToCart=document.querySelectorAll('[data-to-cart="button"]')
    
    buttonsToCart.forEach((buttonToCart)=>{
        
        buttonToCart.addEventListener('click', (event)=>{
            const button=event.target;
            const cerElement={
                name:button.dataset.name,
                price:button.dataset.price
            }
            goodsToCart.push(cerElement);
            let sum=0;
            goodsToCart.forEach((good)=>{
                sum += Number(good.price);
            })
            if(goodsToCart.length===1){
                korsina.setAttribute('data-content-count','1');
            }else{
                korsina.dataset.contentCount=goodsToCart.length;
            }
            console.log(goodsToCart, (Math.round(sum*100)/100));
            const oldSum=document.querySelector('.summa');
            if(oldSum){
                oldSum.remove();
            }
            
            addSumDiv(Math.round(sum*100)/100);

            if(korsina.classList.contains('active')){
                resetCart();
            }

        })
    })
}




function cart(){
    goodsToCart.sort((a,b)=>a.price-b.price)
    let goodsToCartSet=new Set(goodsToCart.map(item=>JSON.stringify(item)));
    goodsToCartSet=Array.from(goodsToCartSet).map(item=>JSON.parse(item));
    
    const div=document.createElement('div')
    div.className='div_cart';
    div.dataset.conteiner='true';
    
    for(let goodSet of goodsToCartSet){
        let count=0;
        goodsToCart.forEach((goodArr)=>{
            if(goodArr.name===goodSet.name){
                count++;
            }
        })
        div.insertAdjacentHTML('afterbegin', `
            <div class="one_good_of_cart">
                <span>${goodSet.name}</span>
                <span class="cart_price">${goodSet.price*count}$</span>
                <span class="cart_price">${count} шт.</span>
                <button class="delete_one_tovar tap"
                data-name="${goodSet.name}"
                data-price="${goodSet.price}"
                data-del-cart="delButton"
                >
                <div class="line"></div>
                </button>
                <button class="add_one_tovar tap"
                data-to-cart="button"
                data-name="${goodSet.name}"
                data-price="${goodSet.price}"
                >+</button>
            
            </div>
            `)
            
        }
        return div
    }

function sumDiv(sum){
    if(sum===0){
        return `<span></span>`;
    }
    return `
    <div class="summa">${sum}$</div>
    `
}
    
function addSumDiv(sum){
    headerStore.insertAdjacentHTML('afterend', sumDiv(sum));

}

const buttonToClearCart=document.querySelector('.clear_cart');
buttonToClearCart.addEventListener('click', ()=>{
    const oldSum=document.querySelector('.summa');
    const oldCart=document.querySelector('.div_cart');
    if(oldSum){
        oldSum.remove();
    }
    goodsToCart=[];
    if(oldCart){
        oldCart.remove();
        headerStore.insertAdjacentElement('afterend',cart() )
    }

    console.log(goodsToCart);
    korsina.removeAttribute('data-content-count');
    
    korsina.style.display = 'none';
    korsina.offsetHeight;
    korsina.style.display = '';
})

function deleteOneCart(){

    if(korsina.classList.contains('active')){
        const delButtons=document.querySelectorAll('[data-del-cart="delButton"]')
        
        delButtons.forEach((delButton)=>{
            delButton.addEventListener('click', () => {
                let nameCart=delButton.dataset.name;
                let index=goodsToCart.findIndex(item=>item.name===nameCart);
                console.log(index);
                if(index!=(-1)){
                    goodsToCart.splice(index,1);
                }
                if(goodsToCart.length===0){
                    korsina.removeAttribute('data-content-count');
                }else{
                    korsina.dataset.contentCount=goodsToCart.length;
                }
                let sum=0;
                goodsToCart.forEach((good)=>{
                    sum += Number(good.price);
                })

                const oldSum=document.querySelector('.summa');
                if(oldSum){
                    oldSum.remove();
                }
            
                addSumDiv(Math.round(sum*100)/100);


                
                if (korsina.classList.contains('active')) {
                    const oldContent = document.querySelector('[data-conteiner="true"]');
                    if (oldContent) {
                        oldContent.remove();
                    }
                    headerStore.insertAdjacentElement('afterend', cart());
                    deleteOneCart();
                    addInCart()
                }

                console.log(goodsToCart)
            })
        })
        
    }
}
