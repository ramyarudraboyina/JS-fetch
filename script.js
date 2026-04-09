var rows = document.getElementById('rows')

async function fetchUsers(){
    const rawRes = await fetch('https://jsonplaceholder.typicode.com/users')
    const users = await rawRes.json()

    users.forEach(user => {
        let trEle = document.createElement('tr')

        let td1 = document.createElement('td')
        td1.innerHTML = user.name
        trEle.append(td1)

        let td2 = document.createElement('td')
        td2.innerHTML = user.username
        trEle.append(td2)

        let td3 = document.createElement('td')
        td3.innerHTML = user.email
        trEle.append(td3)

        let td4 = document.createElement('td')
        td4.innerHTML = user.phone
        trEle.append(td4)

        let td5 = document.createElement('td')
        td5.innerHTML = user.company.name
        trEle.append(td5)

        rows.appendChild(trEle)
    });
}

fetchUsers()