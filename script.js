let btn = document.getElementById("searchBtn")
let result = document.getElementById("result")

btn.addEventListener("click", getCountry)

async function getCountry(){

    let country = document.getElementById("countryInput").value

    result.innerHTML = "loading..."

    try{

        let response = await fetch("https://restcountries.com/v3.1/name/" + country)

        if(!response.ok){
            throw new Error("Country not found")
        }

        let data = await response.json()

        let c = data[0]

        result.innerHTML = `
<div class="card">
<img src="${c.flags.png}">
<h2>${c.name.common}</h2>
<p><b>Capital:</b> ${c.capital}</p>
<p><b>Population:</b> ${c.population}</p>
</div>
`

    }

    catch(error){

        result.innerHTML = "country not found"

    }

}