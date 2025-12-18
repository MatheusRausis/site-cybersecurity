const buttonCarrossel = document.querySelectorAll(".button");
const cards = document.querySelectorAll(".cards-carrossel");
function passCards(){
    const buttonSelect = document.querySelector(".select");
    let currentIndex = Array.from(buttonCarrossel).indexOf(buttonSelect);
    let newIndex = (currentIndex + 1) % buttonCarrossel.length;
    buttonSelect.classList.remove("select");
    buttonCarrossel[newIndex].classList.add("select");
    const cardOn = document.querySelector(".on");
    cardOn.classList.remove("on");
    cards[newIndex].classList.add("on");
};
let intervalo = setInterval(passCards, 14000);
buttonCarrossel.forEach((button, index) => {
    button.addEventListener("click", () => {
        clearInterval(intervalo)
        const buttonSelect = document.querySelector(".select");
        buttonSelect.classList.remove("select");
        button.classList.add("select");
        const cardOn = document.querySelector(".on");
        cardOn.classList.remove("on")
        cards[index].classList.add("on")
        setTimeout(() => {
            intervalo = setInterval(passCards, 14000)
        },3000);
    });
});

function openLink(link){
    window.open(link, "_blank");
}

class PopUp{
    constructor(popupElement, data){
        this.popupElement = popupElement;
        this.popupTitle = popupElement.querySelector("#title-tool");
        this.popupService = popupElement.querySelector("#service");
        this.popupAttack = popupElement.querySelector("#assists-attack");
        this.popupDefense = popupElement.querySelector("#defense-measures");
        this.popupImage = popupElement.querySelector("#image")
        this.popupClose = popupElement.querySelector(".close");
        this.data = data;
        this.popupClose.addEventListener("click", () => this.hide());
        window.addEventListener("click", (e) => {
            if (e.target == this.popupElement){
                this.hide()
            }
        });
    }

    show(contentId){
        const content = this.data[contentId];
        if(content){
            this.popupTitle.textContent = content.title;
            this.popupService.textContent = content.service;
            this.popupAttack.textContent = content.attack;
            this.popupDefense.textContent = content.defense;
            this.popupImage.src = content.image;
            this.popupElement.style.display = "flex";
        }
    }

    hide(){
        this.popupElement.style.display = "none"
    }
}

const popupData = {
    1:{image: "src/img/Nmap.jpg", title: "Nmap", service: "O Nmap é uma ferramenta amplamente utilizada para mapear redes e identificar dispositivos conectados, serviços ativos e portas abertas em um sistema.", attack: "Com essas informações, um atacante consegue entender como o sistema está configurado e identificar possíveis pontos de entrada, facilitando a escolha de ataques mais específicos.", defense: "Manter apenas portas necessárias abertas, utilizar firewalls e monitorar tentativas de varredura são medidas essenciais para reduzir riscos."},
    2:{image: "src/img/Burp.jpg", title: "Burp Suite", service: "O Burp Suite é uma ferramenta voltada para a análise e testes de segurança em aplicações web, muito usada para identificar falhas em sites.", attack: "Ela permite interceptar e modificar requisições entre o navegador e o servidor, possibilitando a exploração de vulnerabilidades como SQL Injection e XSS.", defense: "Implementar validações no back-end, utilizar HTTPS e realizar testes de segurança regulares ajudam a prevenir esse tipo de ataque."},
    3:{image: "src/img/Metasploit.jpg", title: "Metasploit", service: "O Metasploit é uma plataforma que reúne diversos exploits prontos para testar falhas conhecidas em sistemas e aplicações.", attack: "Ela automatiza a exploração de vulnerabilidades, permitindo que atacantes se aproveitem rapidamente de sistemas desatualizados.", defense: "Manter softwares atualizados e aplicar correções de segurança com frequência é a forma mais eficaz de se proteger."},
    4:{image: "src/img/Kali Linux.jpg", title: "Kali Linux", service: "O Kali Linux é um sistema operacional desenvolvido especificamente para testes de invasão e auditorias de segurança.", attack: "Ele reúne diversas ferramentas que facilitam análises de redes, exploração de falhas e testes de segurança em geral.", defense: "Monitorar atividades suspeitas e controlar rigorosamente o acesso aos sistemas ajuda a identificar tentativas de ataque."},
    5:{image: "src/img/Wireshark.png", title: "Wireshank", service: "O Wireshark é uma ferramenta usada para capturar e analisar o tráfego de dados em redes de computadores.", attack: "Através da captura de pacotes, um atacante pode visualizar informações que trafegam na rede, caso não estejam protegidas.", defense: "Utilizar criptografia, como HTTPS e redes seguras, impede que os dados sejam lidos mesmo se forem interceptados."},
    6:{image: "src/img/Hydra.jpg", title: "Hydra", service: "O Hydra é uma ferramenta voltada para testes de autenticação, simulando ataques de força bruta.", attack: "Ela testa automaticamente várias combinações de usuário e senha até encontrar credenciais válidas.", defense: "Bloquear contas após várias tentativas falhas e utilizar autenticação em dois fatores reduz significativamente esse risco."},
};

const popupElement = document.getElementById("popup-tool");
const popup = new PopUp(popupElement, popupData);

document.querySelectorAll(".tool").forEach(button => {
    button.addEventListener("click", function() {
    const contentId = this.getAttribute("data-id");
    popup.show(contentId)
    });
});