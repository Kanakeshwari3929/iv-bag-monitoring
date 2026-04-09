let url = "https://api.thingspeak.com/channels/3125796/feeds.json?results=10";

fetch(url)
.then(res => res.json())
.then(data => {

let feeds = data.feeds;

// Latest value
let latest = feeds[feeds.length - 1];

document.getElementById("weight").innerText = latest.field1;

// Alert condition
if(latest.field1 < 200){
document.getElementById("alert").innerText = "LOW ⚠️";
} else {
document.getElementById("alert").innerText = "NORMAL ✅";
}

// Table data
let table = "";

feeds.forEach(feed => {
table += `
<tr>
<td>${feed.created_at}</td>
<td>${feed.field1}</td>
</tr>
`;
});

document.getElementById("tableData").innerHTML = table;

});