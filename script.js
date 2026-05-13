const countries = [
{
name:"Portugal",
flag:"https://flagcdn.com/w320/pt.png",
cities:["Lisboa","Porto","Braga"],
timezone:"Europe/Lisbon",
img:"https://picsum.photos/seed/pt/600/400"
},
{
name:"Brasil",
flag:"https://flagcdn.com/w320/br.png",
cities:["São Paulo","Rio","Salvador"],
timezone:"America/Sao_Paulo",
img:"https://picsum.photos/seed/br/600/400"
},
{
name:"Japão",
flag:"https://flagcdn.com/w320/jp.png",
cities:["Tokyo","Osaka","Kyoto"],
timezone:"Asia/Tokyo",
img:"https://picsum.photos/seed/jp/600/400"
},
{
name:"EUA",
flag:"https://flagcdn.com/w320/us.png",
cities:["New York","LA","Chicago"],
timezone:"America/New_York",
img:"https://picsum.photos/seed/us/600/400"
},
{
name:"França",
flag:"https://flagcdn.com/w320/fr.png",
cities:["Paris","Lyon","Nice"],
timezone:"Europe/Paris",
img:"https://picsum.photos/seed/fr/600/400"
},
{
name:"Itália",
flag:"https://flagcdn.com/w320/it.png",
cities:["Roma","Milão","Veneza"],
timezone:"Europe/Rome",
img:"https://picsum.photos/seed/it/600/400"
},
{
name:"São Tomé e Príncipe",
flag:"https://flagcdn.com/w320/st.png",
cities:["São Tomé","Trindade"],
timezone:"Africa/Sao_Tome",
img:"https://picsum.photos/seed/st/600/400"
}
]

// expandir até 150 países simulados
while(countries.length < 150){
countries.push({
name:"Country " + countries.length,
flag:"https://flagcdn.com/w320/un.png",
cities:["City A","City B","City C"],
timezone:"Europe/London",
img:"https://picsum.photos/seed/" + countries.length + "/600/400"
})
}

function getTime(zone){
return new Date().toLocaleTimeString("pt-PT",{timeZone:zone})
}

function render(list){
const container = document.getElementById("container")
container.innerHTML = ""

list.forEach(c=>{
container.innerHTML += `
<div class="card">

<img src="${c.img}">

<h3>
<img class="flag" src="${c.flag}">
${c.name}
</h3>

<p>Cidades: ${c.cities.join(", ")}</p>

<p>Hora local: ${getTime(c.timezone)}</p>

</div>
`
})
}

document.getElementById("search").addEventListener("input",(e)=>{
const value = e.target.value.toLowerCase()
render(countries.filter(c=>c.name.toLowerCase().includes(value)))
})

render(countries)
setInterval(()=>render(countries),1000)

// login demo
function openLogin(){
document.getElementById("loginBox").style.display="flex"
}

function closeLogin(){
document.getElementById("loginBox").style.display="none"
}
