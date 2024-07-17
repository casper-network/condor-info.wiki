import { Octokit } from "octokit";
import fs from "fs";

const octokit = new Octokit({
    auth: process.env.TOKEN,
});

const owner = "casper-network";
const repo = "condor-info";

var res = await octokit.request('GET /repos/{owner}/{repo}/contents/{path}', {
    owner: owner,
    repo: repo,
    path: 'articles',
    headers: {
        'X-GitHub-Api-Version': '2022-11-28'
    }
})

//console.log(res);
async function getAllArticles() {
    res.data.forEach(async entry => {
        console.log(entry);
        const response = await fetch(entry.download_url, {
            method: 'GET'
        })
        const buffer = await response.arrayBuffer()
        fs.writeFileSync(entry.path, Buffer.from(buffer), { encoding: 'utf8', flag: 'w' });
    });
}

getAllArticles().then(() => console.log("Done"));


// var res2 = await octokit.request('GET /repos/{owner}/{repo}/git/trees/{tree_sha}?recursive=1', {
//     owner: owner,
//     repo: repo,
//     tree_sha: 'main',
//     headers: {
//         'X-GitHub-Api-Version': '2022-11-28'
//     }
// });
// console.log(res2);

