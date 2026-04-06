document.addEventListener("DOMContentLoaded",function(){
    const searchButton=document.getElementById("search-btn");
    const usernameInput=document.getElementById("user-input");
    const statsContainer=document.querySelector(".stats-container");
    const easyProgressCircle=document.querySelector(".easy-progress");
    const mediumProgressCircle=document.querySelector(".medium-progress");
    const hardProgressCircle=document.querySelector(".hard-progress");
    const easyLabel=document.getElementById("easy-label");
    const mediumLabel=document.getElementById("medium-label");
    const hardLabel=document.getElementById("hard-label");
    const cardStatsContainer=document.querySelector(".stats-cards");

    function renderUserStats(data){
       
        easyLabel.textContent = `${data.easySolved}/${data.totalEasy}`;
        mediumLabel.textContent = `${data.mediumSolved}/${data.totalMedium}`;
        hardLabel.textContent = `${data.hardSolved}/${data.totalHard}`;

        
        const easyPercent = (data.easySolved / data.totalEasy) * 100;
        
        const mediumPercent = (data.mediumSolved / data.totalMedium) * 100;
        const hardPercent = (data.hardSolved / data.totalHard) * 100;

        if(easyProgressCircle){
            easyProgressCircle.style.setProperty("--progress-degree", `${easyPercent}%`);
        }

        if(mediumProgressCircle){
            mediumProgressCircle.style.setProperty("--progress-degree", `${mediumPercent}%`);
        }

        if(hardProgressCircle){
            hardProgressCircle.style.setProperty("--progress-degree", `${hardPercent}%`);
        }
        const totalSubmissionsAll = data.totalSubmissions
        ?.find(item => item.difficulty === "All")
        ?.submissions || 0;
        const cardsData = [
            { label: "Total Solved", value: data.totalSolved },
            { label: "Total Submissions", value: totalSubmissionsAll },
            { label: "Ranking", value: data.ranking },
            { label: "Contribution Points", value: data.contributionPoint }
        ];

        cardStatsContainer.innerHTML = cardsData.map(item => {
            return `
                <div class="card">
                    <h4>${item.label}</h4>
                    <p>${item.value}</p>
                </div>
            `;
        }).join("");
    }

    //return true or false based on a regex(regular expression)
    function validateUsername(username){
        if(username.trim()===""){
            alert("Username should not be empty");
            return false;
        }
        const regex=/^[A-Za-z0-9_-]{1,20}$/;
        const isMatching=regex.test(username);
        if(!isMatching){
            alert("Invalid Username");
        }
        return isMatching;

    }

    async function fetchUserDetails(username){
        const url=`https://leetcode-api-faisalshohag.vercel.app/${username}`
        searchButton.textContent="Searching...";
        searchButton.disabled=true;
        try{
            const response=await fetch(url);
            if(!response.ok){
                throw new Error(`Error ${response.status}: Unable to fetch user details`);
            }
            const data=await response.json();
            console.log(data);
            if(!data || data.status==="error" || data.message==="User not found" || data.totalSolved===undefined){
                statsContainer.innerHTML = `
                    <div style="margin-top:12px; padding:10px 14px; border-radius:6px; background:#e8eefc; color:#1f3a8a; border:1px solid #bfcdfa; text-align:center; font-weight:600;">
                        No data Found
                    </div>
                `;
                return;
            }
            renderUserStats(data);
        }
        catch(error){
            statsContainer.innerHTML = `
                <div style="margin-top:12px; padding:10px 14px; border-radius:6px; background:#e8eefc; color:#1f3a8a; border:1px solid #bfcdfa; text-align:center; font-weight:600;">
                    ${error.message}
                </div>
            `;
            console.error(error);
        }
        finally{
            searchButton.textContent="Search";
            searchButton.disabled=false;
        }
    }


    searchButton.addEventListener('click',function(){
        const username=usernameInput.value;
        const isValid=validateUsername(username);
        if(!isValid){
            return;
        }
        fetchUserDetails(username);
    })


})


