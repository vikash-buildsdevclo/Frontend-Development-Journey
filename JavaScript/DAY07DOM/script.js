var reels = [
  {
    username: "rahul_dev",
    likeCount: 12500,
    isLike: false,
    commentCount: 340,
    caption: "Life is better when you keep learning 🚀",
        video: "./reels/videos1.mp4",
    userProfile: "https://i.pravatar.cc/150?img=12",
    shareCount: 120,
    isFollowed: false
  },
  {
    username: "ankita_sharma",
    likeCount: 25800,
    isLike: true,
    commentCount: 560,
    caption: "Just living my best life ❤️",
  video: "./reels/videos2.mp4",
    userProfile: "https://i.pravatar.cc/150?img=47",
    shareCount: 450,
    isFollowed: true
  },
  {
    username: "tech_with_aman",
    likeCount: 8900,
    isLike: false,
    commentCount: 210,
    caption: "JavaScript makes everything possible 💻",
    video: "./reels/videos3.mp4",
    userProfile: "https://i.pravatar.cc/150?img=11",
    shareCount: 85,
    isFollowed: true
  },
  {
    username: "priya_verma",
    likeCount: 45200,
    isLike: false,
    commentCount: 1200,
    caption: "Dream big and work hard ✨",
   video: "./reels/videos4.mp4",
    userProfile: "https://i.pravatar.cc/150?img=44",
    shareCount: 780,
    isFollowed: false
  },
  {
    username: "fitness_raj",
    likeCount: 18700,
    isLike: true,
    commentCount: 430,
    caption: "No excuses, just results 💪",
   video: "./reels/videos5.mp4",
    userProfile: "https://i.pravatar.cc/150?img=13",
    shareCount: 230,
    isFollowed: true
  },
  {
    username: "neha_creations",
    likeCount: 32100,
    isLike: false,
    commentCount: 890,
    caption: "Creativity has no limits 🎨",
    video: "./reels/videos6.mp4",
    userProfile: "https://i.pravatar.cc/150?img=49",
    shareCount: 560,
    isFollowed: false
  },
  {
    username: "travel_with_adi",
    likeCount: 67000,
    isLike: true,
    commentCount: 1500,
    caption: "Mountains are calling 🏔️",
   video: "./reels/videos7.mp4",
    userProfile: "https://i.pravatar.cc/150?img=15",
    shareCount: 2100,
    isFollowed: true
  },
  {
    username: "sneha_music",
    likeCount: 14300,
    isLike: false,
    commentCount: 320,
    caption: "Music is the language of the soul 🎶",
    video: "./reels/videos8.mp4",
    userProfile: "https://i.pravatar.cc/150?img=45",
    shareCount: 190,
    isFollowed: false
  },
  {
    username: "coding_with_aryan",
    likeCount: 9800,
    isLike: false,
    commentCount: 275,
    caption: "Consistency is the key to success 🔥",
   video: "./reels/videos9.mp4",
    userProfile: "https://i.pravatar.cc/150?img=14",
    shareCount: 145,
    isFollowed: true
  },
  {
    username: "isha_lifestyle",
    likeCount: 56300,
    isLike: true,
    commentCount: 980,
    caption: "Collect moments, not things ❤️",
    video: "./reels/videos10.mp4",
    userProfile: "https://i.pravatar.cc/150?img=48",
    shareCount: 950,
    isFollowed: false
  }
];
var sum = '';
reels.forEach(function(elem){
sum = sum + `<div class="reel">
     <video autoplay loop muted src="${elem.video}"></video>
      <div class="bottom">
      <div class="user">
<img src="${elem.userProfile}" alt="">
<h4>${elem.username}</h4>
<button>${elem.isFollowed?'Unfollow':'Follow'}</button>
      </div>
      <h3>${elem.caption}</h3>
</div>
<div class="right">
      <div class="like">
            <h4 class="like-icon" ><i class="ri-heart-3-line"></i></h4>
            <h6>${elem.likeCount}</h6>
      </div>
       <div class="Comment">
            <h4 class="Comment-icon" ><i class="ri-chat-1-line"></i></h4>
            <h6>${elem.commentCount}</h6>
      </div>
       <div class="Share">
            <h4 class="Share-icon" ><i class="ri-send-plane-2-line"></i></h4>
            <h6>${elem.shareCount}</h6>
      </div>
      <div class="Menu">
            <h4 class="Menu-icon " ><i class="ri-more-2-fill"></i></i></h4>
      </div>
      
</div>
                       </div>  ` 
})
var allReels = document.querySelector('.all-reels');
allReels.innerHTML = sum;