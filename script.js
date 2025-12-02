async function getdata() {
    const data = await fetch('https://dummyjson.com/users');
    const records = await data.json();

    let tab = '';
    records.users.forEach(function(user) {
        tab += `<tr>
             <td>${user.id}</td>
             <td>${user.firstName}</td>
              <td>${user.lastName}</td>
              <td>${user.age}</td>
              <td>${user.gender}</td>
              <td>${user.email}</td>
         </tr>`
    })
    document.getElementById('tbody').innerHTML = tab;
}