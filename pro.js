const reels = [
  { 
    ismuted: true,
    username: "alex_j",
    likeCount: 1240,
    isLiked: true,
    commentCount: 89,
    caption: "Morning vibes ✨",
    video: "video 1.mp4",
    userprofile: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    shareCount: 34,
    isFollowed: true
  },
  { 
    ismuted: true,
    username: "travel_with_sam",
    likeCount: 9821,
    isLiked: false,
    commentCount: 412,
    caption: "This place feels unreal 🌍",
    video: "video 2.mp4",
    userprofile: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop",
    shareCount: 210,
    isFollowed: false
  },
  { 
    ismuted: true,
    username: "foodie_lina",
    likeCount: 3450,
    isLiked: true,
    commentCount: 156,
    caption: "Homemade pasta 🍝",
    video: "video 3.mp4",
    userprofile: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
    shareCount: 67,
    isFollowed: true
  },
  { 
    ismuted: true,
    username: "fit_mike",
    likeCount: 2210,
    isLiked: false,
    commentCount: 98,
    caption: "Consistency over motivation 💪",
    video: "video 4.mp4",
    userprofile: "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=100&h=100&fit=crop",
    shareCount: 45,
    isFollowed: false
  },
  { 
    ismuted: true,
    username: "art.by.nina",
    likeCount: 1876,
    isLiked: true,
    commentCount: 134,
    caption: "New sketch drop 🎨",
    video: "video 5.mp4",
    userprofile: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=100&h=100&fit=crop",
    shareCount: 59,
    isFollowed: true
  },
  { 
    ismuted: true,
    username: "tech_tom",
    likeCount: 5640,
    isLiked: true,
    commentCount: 301,
    caption: "This feature is underrated 👀",
    video: "video 6.mp4",
    userprofile: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop",
    shareCount: 143,
    isFollowed: false
  },
  {
    ismuted: true,
    username: "nature.soul",
    likeCount: 7420,
    isLiked: false,
    commentCount: 278,
    caption: "Peace begins here 🌲",
    video: "video 7.mp4",
    userprofile: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
    shareCount: 189,
    isFollowed: true
  },
  {
    ismuted: true,
    username: "dance_with_lee",
    likeCount: 9120,
    isLiked: true,
    commentCount: 520,
    caption: "Tried a new routine 🔥",
    video: "video 8.mp4",
    userprofile: "https://images.unsplash.com/photo-1541534401786-2077eed87a74?w=100&h=100&fit=crop",
    shareCount: 260,
    isFollowed: false
  },
  { 
    ismuted: true,
    username: "daily_quotes",
    likeCount: 1320,
    isLiked: false,
    commentCount: 44,
    caption: "One step at a time.",
    video: "video 9.mp4",
    userprofile: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop",
    shareCount: 22,
    isFollowed: true
  },
  { 
    ismuted: true,
    username: "city_life",
    likeCount: 4680,
    isLiked: true,
    commentCount: 190,
    caption: "Night lights 🌃",
    video: "video 10.mp4",
    userprofile: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    shareCount: 88,
    isFollowed: false
  }
];

var allReels = document.querySelector(".All-reels");

function addData(){
  var sum = ""
  reels.forEach(function(elem, idx) {
    sum = sum + ` <div class="reel">
                   <video autoplay loop ${elem.ismuted ? "muted" : ""} src="${elem.video}"></video>
                   <div class="mute" id=${idx}>
                   ${elem.ismuted ? '<i class="ri-volume-mute-fill"></i>': '<i class="ri-volume-up-line"></i>'}
          </div>
                    <div class="bottom">
                        <div class="user">
                            <img src="${elem.userprofile}" alt="">
                            <h4>${elem.username}</h4>
                            <button id=${idx} class="follow">${elem.isFollowed ? "Following" : "Follow"}</button>
                        </div>
                        <h3>${elem.caption}</h3>
                    </div>
                    <div class="right">
                        <div id=${idx} class="like">
                           <h4 class="like-icon">${elem.isLiked ? '<i class=" love ri-heart-fill"></i>' : '<i class="ri-heart-3-line"></i>'}</h4>
                           <h6>${elem.likeCount}</h6>
                        </div>
                        <div class="comment">
                           <h4 class="comment-icon"><i class="ri-chat-3-line"></i></h4>
                           <h6>${elem.commentCount}</h6>
                        </div>
                        <div class="share">
                            <h4 class="share-icon"><i class="ri-send-plane-fill"></i></h4>
                           <h6>${elem.shareCount}</h6>
                        </div>
                        <div class="menu">
                            <h4 class="menu-icon"><i class="ri-more-2-fill"></i></h4>
                        </div>
                    </div>
                </div>`
  });
  allReels.innerHTML = sum;
}
addData();

allReels.addEventListener("click", function(val) {

  if(val.target.className == "like") {
    if(!reels[val.target.id].isLiked){
      reels[val.target.id].likeCount++;
      reels[val.target.id].isLiked = true;
    } else {
        reels[val.target.id].likeCount--;
        reels[val.target.id].isLiked = false;
    }
    addData();
  }
  if(val.target.className == "follow") {
      if(!reels[val.target.id].isFollowed){
        reels[val.target.id].isFollowed = true;
      }
      else {
        reels[val.target.id].isFollowed = false;
      }
      addData();
  }      
  
  const muteBtn = val.target.closest(".mute");
  if (muteBtn) {
    const idx = muteBtn.id;
    reels[idx].ismuted = !reels[idx].ismuted;
    addData();
  }
  
});