// MENU MOBILE

const hamburguer =
document.querySelector(".hamburguer");

const menu =
document.querySelector(".menu");

hamburguer.addEventListener("click", () => {
    menu.classList.toggle("active");
});


// FAQ ACCORDION

const faqBtns =
document.querySelectorAll(".faq-btn");

faqBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        const content =
        btn.nextElementSibling;

        if(content.style.maxHeight){
            content.style.maxHeight = null;
        }else{
            content.style.maxHeight =
            content.scrollHeight + "px";
        }

    });

});


// COPIAR FORMULAS

const copyBtns =
document.querySelectorAll(".copy-btn");

copyBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        const formula =
        btn.previousElementSibling.innerText;

        navigator.clipboard.writeText(formula);

        btn.innerText = "Copiado!";

        setTimeout(() => {
            btn.innerText =
            "Copiar Fórmula";
        }, 2000);

    });

});


// DOWNLOAD

function baixarArquivo(){
    const link = document.createElement('a');
    link.href = '/downloads/Controle de Estoque.xlsx';
    link.download = 'Controle de Estoque.xlsx';
    link.click();
}


const downloads =
document.querySelectorAll(".download-btn");

downloads.forEach(btn => {

    btn.addEventListener("click", () => {

        alert(
        "Download iniciado com sucesso!"
        );

    });

});


// ANIMAÇÃO AO ROLAR

const elementos =
document.querySelectorAll(
".card, .formula-box"
);

function animar(){

    elementos.forEach(item => {

        const posicao =
        item.getBoundingClientRect().top;

        if(posicao < window.innerHeight - 100){

            item.classList.add("show");

        }

    });

}

window.addEventListener("scroll", animar);

animar();