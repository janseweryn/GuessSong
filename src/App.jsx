import React, { useState, useRef, useEffect } from "react";
import songsData from "./songs.json";
import SearchBar from "./components/SearchBar";
import "./App.css";

// 🟢 RĘCZNIE DEFINIOWANE DAILY
const manualDaily = {
    "2026-10-17": [
     {
      title: "Hot To Go!",
      artist: "Chappell Roan",
      cover:  "/songs/covers/princess.jpg",
      snippet: "/songs/pop/hot_go.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Back to the Old House",
      artist: "The Smiths",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/fb/73/d5/fb73d503-8e0a-c17f-7f34-ac5a566a192d/825646642847.jpg/600x600bb.jpg",
      snippet: "/songs/rock/the_smiths_back_to_the_old_house.mp3",
      categories: ["rock"],
      dailyCategory: "Rock",
    },
    {
      title: "Black Beatles (feat. Gucci Mane)",
      artist: "Rae Sremmurd",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/22/fa/68/22fa68f2-4269-4f9d-5cda-9eca2071f0db/16UMGIM21219.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/rap/rae_sremmurd_black_beatles_feat_gucci_mane.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-10-18": [
     {
      title: "Housewife",
      artist: "Tate McRae",
      cover:  "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/2b/96/2b/2b962b77-3a04-5650-aefd-37ecfce04b03/196874840146.jpg/600x600bb.jpg",
      snippet: "/songs/pop/tate_mcrae_housewife.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Hysteria",
      artist: "Muse",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/4a/73/ab/4a73abdf-1d55-b3fe-484d-e023a507428e/5054197904233.jpg/600x600bb.jpg",
      snippet: "/songs/rock/muse_hysteria.mp3",
      categories: ["rock"],
      dailyCategory: "Rock",
    },
    {
      title: "We Are One (Ole Ola) [The Official 2014 FIFA World Cup Song] [feat. Jennifer Lopez & Cláudia Leitte]",
      artist: "Pitbull",
      cover: "/songs/pop/pitbull_we_are_one_ole_ola_the_official_2014_fifa_world_cup_song_feat_jennifer_lopez_cl_udia_leitte_olodum_mix.mp3",
      snippet: "https://is1-ssl.mzstatic.com/image/thumb/Music4/v4/9d/30/bd/9d30bdd8-fa07-5193-3163-804fb2ae5305/886444556958.jpg/600x600bb.jpg",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-10-19": [
     {
      title: "Don't You Worry Child (feat. John Martin)",
      artist: "Swedish House Mafia",
      cover:  "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/6a/30/7d/6a307d9d-2d13-999a-3b9c-03221087f845/15UMGIM27846.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/pop/swedish_house_mafia_don_t_you_worry_child_feat_john_martin.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Selfless",
      artist: "The Strokes",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/62/a6/ff/62a6ff2a-95c9-5302-31f4-2dcca9e40323/886448281085.jpg/600x600bb.jpg",
      snippet: "/songs/rock/the_strokes_selfless.mp3",
      categories: ["rock"],
      dailyCategory: "Rock",
    },
    {
      title: "Hate It or Love It (feat. 50 Cent)",
      artist: "The Game",
      cover:  "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/fe/d1/3b/fed13b47-091c-a793-56ad-b2bbc677e92a/00602498641453.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/rap/the_game_hate_it_or_love_it_feat_50_cent.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-10-20": [
     {
      title: "We Can't Be Friends (wait for your love)",
      artist: "Ariana Grande",
      cover:  "/songs/covers/eternal.jpg",
      snippet: "/songs/pop/we_cant_friends.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Rock the Casbah",
      artist: "The Clash",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/71/b6/8a/71b68ab0-f2d7-5cf0-636c-c27de6ce8aed/886443520707.jpg/600x600bb.jpg",
      snippet: "/songs/rock/the_clash_rock_the_casbah.mp3",
      categories: ["rock"],
      dailyCategory: "Rock",
    },
    {
      title: "Can I Kick It?",
      artist: "A Tribe Called Quest",
      cover:  "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/f8/28/e9/f828e985-7724-112e-1658-80f9dea61952/dj.zpkqadnl.jpg/600x600bb.jpg",
      snippet: "/songs/rap/a_tribe_called_quest_can_i_kick_it.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-10-21": [
     {
      title: "A Sky Full Of Stars",
      artist: "Coldplay", 
      cover:  "/songs/covers/ghost.jpg",
      snippet: "/songs/pop/full_stars.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Angie",
      artist: "The Rolling Stones",  
      cover: "/songs/covers/goats.jpg",
      snippet: "/songs/rock/angie.mp3",
      categories: ["rock"],
      dailyCategory: "Rock",
    },
    {
      title: "Godzilla (feat. Juice WRLD)",
      artist:  "Eminem",
      cover:  "/songs/covers/musicmurder.jpg",
      snippet: "/songs/rap/godzilla.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-10-22": [
     {
      title: "Lose You To Love Me",
      artist: "Selena Gomez",
      cover:  "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/2f/2a/ab/2f2aabd8-c2e6-a8f3-0ed2-c838488d6ec2/19UMGIM93235.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/pop/selena_gomez_lose_you_to_love_me.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Sour Times",
      artist: "Portishead", 
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/c1/71/93/c1719342-df7d-e9c5-c87c-53dae5afb289/00042282855329.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/pop/portishead_sour_times.mp3",
      categories: ["rock"],
      dailyCategory: "Rock",
    },
    {
      title: "death bed (feat. beabadoobee) [coffee for your head]",
      artist:  "Powfu",
      cover:  "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/8b/a9/36/8ba936f3-2d8b-1012-89cc-92f75eb76961/886448289180.jpg/600x600bb.jpg",
      snippet:  "/songs/rap/powfu_death_bed_feat_beabadoobee_coffee_for_your_head.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
   "2026-10-23": [
     {
      title: "Nicole Kidman",
      artist: "ADÉLA",
      cover:  "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/53/c6/9a/53c69a6a-d1c4-0983-a20c-a67dceae554f/26UMGIM82372.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/pop/ad_la_nicole_kidman.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Marianne",
      artist: "Fontaines D.C.",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/24/10/8c/24108c9c-845b-40f3-6175-9effb95e1d5c/191404167373.png/600x600bb.jpg",
      snippet: "/songs/rock/fontaines_d_c_marianne.mp3",
      categories: ["rock"],
      dailyCategory: "Rock",
    },
    {
      title: "SaWaDiKa",
      artist:  "LISA",
      cover:  "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/de/b3/1c/deb31ca3-1670-7bf1-7d02-5cc60d11c882/196874742235.jpg/600x600bb.jpg",
      snippet:  "/songs/pop/lisa_sawadika.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-10-24": [
     {
      title: "I Ain't Worried",
      artist: "OneRepublic",
      cover:  "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/e6/14/14/e6141444-6597-4c3a-7ad1-86304528acf4/22UMGIM45569.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/pop/onerepublic_i_ain_t_worried.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "I remember how your hands felt on mine",
      artist: "Wisp",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/99/f2/45/99f245a4-9518-9fa8-d95f-3723819d0f75/24UM1IM11172.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/rock/wisp_i_remember_how_your_hands_felt_on_mine.mp3",
      categories: ["rock"],
      dailyCategory: "Rock",
    },
    {
      title: "Meet Me Halfway",
      artist: "Black Eyed Peas",
      cover:  "/songs/covers/end.jpg",
      snippet:  "/songs/pop/meet_halfway.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-10-25": [
     {
      title: "Magnetic",
      artist: "ILLIT",
      cover:  "h",
      snippet: "/songs/pop/tonimi_anime_tunes_illit_magnetic_marimba.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Sunshine of Your Love",
      artist: "Cream",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/9f/3f/da/9f3fdaab-98af-bec1-633c-212a2705ccf3/00602537802913.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/rock/cream_sunshine_of_your_love.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Moonlight",
      artist: "Kali Uchis",
      cover:  "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/90/87/bf/9087bfb6-ba9a-3157-f102-a8829e634e33/23UMGIM03412.rgb.jpg/600x600bb.jpg",
      snippet:  "/songs/pop/kali_uchis_moonlight.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-10-27": [
     {
      title: "I Knew You Were Trouble",
      artist: "Taylor Swift",  
      cover:  "/songs/covers/red.jpg",
      snippet: "/songs/pop/knew_trouble.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Stairway to Heaven",
      artist: "Led Zeppelin", 
      cover: "/songs/covers/zeppelin4.jpg",
      snippet: "/songs/rock/stairway_heaven.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Paint The Town Red",
      artist: "Doja Cat", 
      cover:  "/songs/covers/scarlet.jpg",
      snippet: "/songs/pop/town_red.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-10-28": [
     {
      title: "Yes Or Yes",
      artist: "Twice",  
      cover:  "/songs/covers/yes.jpg",
      snippet: "/songs/pop/yes2.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Take On Me",
      artist: "a-ha",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3e/0a/38/3e0a38d9-b138-429a-61e1-aeac2fad3263/mzi.iefykuuf.jpg/600x600bb.jpg",
      snippet: "/songs/pop/a_ha_take_on_me.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Kiss Me More (feat. SZA)",
      artist: "Doja Cat", 
      cover: "/songs/covers/her.jpg",
      snippet: "/songs/pop/kiss_more.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
   "2026-10-29": [
     {
      title: "Be the One",
      artist: "Dua Lipa",
      cover:  "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/c1/54/2d/c1542d45-c6c2-12ca-7308-6eacd762c562/190295807870.jpg/600x600bb.jpg",
      snippet: "/songs/pop/dua_lipa_be_the_one.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Riot",
      artist: "Three Days Grace",
      cover: "/songs/covers/onex.jpg",
      snippet: "/songs/rock/riot.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "TV Off (feat. Lefty Gunplay)",
      artist: "Kendrick Lamar",
      cover: "/songs/covers/gnx.jpg",
      snippet: "/songs/rap/tv_off.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
   "2026-10-30": [
     {
      title: "Maps",
      artist: "Maroon 5",
      cover:  "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/0d/f0/8b/0df08b64-3743-4ae0-f3cc-1314716d841d/14UMGIM31675.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/pop/maroon_5_maps.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Bigmouth Strikes Again",
      artist: "The Smiths",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/1a/e8/70/1ae870c3-b402-096b-c4c4-8022af5a2ed9/745099189662.jpg/600x600bb.jpg",
      snippet: "/songs/rock/the_smiths_bigmouth_strikes_again.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Wake Up in the Sky",
      artist: "Gucci Mane, Bruno Mars & Kodak Black",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/79/25/9a/79259a8e-b09e-cf09-e2d2-1159956cf303/075679856241.jpg/600x600bb.jpg",
      snippet: "/songs/rap/gucci_mane_bruno_mars_kodak_black_wake_up_in_the_sky.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-10-31": [
     {
      title: "Spooky, Scary Skeletons",
      artist: "Andrew Gold",
      cover:  "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/d4/fc/a7/d4fca707-6a4a-1766-dda6-cce312965889/22CRGIM34104.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/pop/andrew_gold_dave_wave_spooky_scary_skeletons_dave_wave_electro_swing_remix.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Thriller",
      artist: "Michael Jackson",
      cover: "/songs/covers/thriller.jpg",
      snippet: "/songs/pop/jackson_5_i_can_only_give_you_love.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "The Monster (feat. Rihanna)",
      artist: "Eminem", 
      cover: "/songs/covers/recovery.jpg",
      snippet: "/songs/rap/monster.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-11-01": [
     {
      title: "Drop Dead",
      artist: "Olivia Rodrigo",
      cover:  "/songs/covers/Drop_Dead.png",
      snippet: "/songs/pop/Olivia_Rodrigo_drop_dead.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Bal Wszystkich Świętych",
      artist: "Budka Suflera",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/c8/22/8e/c8228ee3-9f67-c33a-8e34-dbd2e7891832/Budka_Suflera_-_Bal_wszystkich_s_wie_tych_COVER.png/600x600bb.jpg",
      snippet: "/songs/Polskie/budka_suflera_bal_wszystkich_swietych.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Come Back to Earth",
      artist: "Mac Miller",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/e3/38/b5/e338b529-da3f-b4b9-b8f9-1fae428e7a23/093624905899.jpg/600x600bb.jpg",
      snippet: "/songs/rap/mac_miller_come_back_to_earth.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-11-02": [
     {
      title: "You Spin Me Round (Like a Record)",
      artist: "Dead or Alive",
      cover:  "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/1c/84/31/1c8431ca-9852-169c-ad8c-bcf97cc62ae4/mzi.dugjeekd.jpg/600x600bb.jpg",
      snippet: "/songs/pop/dead_or_alive_you_spin_me_round_like_a_record.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Day Of The Dead",
      artist: "Hollywood Undead",
      cover: "/songs/covers/daydead.jpg",
      snippet: "/songs/rock/day_dead.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Look At Me!",
      artist: "XXXTENTACION",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/70/aa/87/70aa8723-81da-ca48-c395-ab1cb19bbc9b/888915347232_cover.jpg/600x600bb.jpg",
      snippet: "/songs/rap/xxxtentacion_look_at_me.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-11-03": [
     {
      title: "No Tears Left To Cry",
      artist: "Ariana Grande",
      cover:  "/songs/covers/sweet.jpg",
      snippet: "/songs/pop/tears_left.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Tears In Heaven",
      artist: "Eric Clapton",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/52/8b/d8/528bd887-f2c7-3e59-a100-b517e064d908/603497909032.jpg/600x600bb.jpg",
      snippet: "/songs/rock/eric_clapton_tears_in_heaven_acoustic_live.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Niepowstrzymany",
      artist: "Gimpson",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f5/42/de/f542de53-d538-58d8-28b6-d1974a545d9c/5902114895136.jpg/600x600bb.jpg",
      snippet: "/songs/Polskie/gimpson_niepowstrzymany.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-11-04": [
     {
      title: "California Gurls (feat. Snoop Dogg)",
      artist: "Katy Perry",
      cover:  "/songs/covers/teenagedream.jpg",
      snippet: "/songs/pop/california_gurls.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Dust In the Wind",
      artist: "Kansas",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/05/05/5d/05055d03-fa2b-1848-75a4-6b626477937c/mzi.icapguzh.jpg/600x600bb.jpg",
      snippet: "/songs/rock/kansas_dust_in_the_wind.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "N.Y. State of Mind",
      artist: "Nas",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/b9/eb/cc/b9ebccbc-5ba4-2cdb-5332-b065739abd9a/886444567619.jpg/600x600bb.jpg",
      snippet: "/songs/rap/nas_n_y_state_of_mind.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-11-05": [
     {
      title: "Blue Jeans",
      artist: "Lana Del Rey",
      cover:  "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/59/10/66/591066ea-3c85-3dfe-ef82-ffdbbcdfc8b9/12UMGIM00033.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/rock/lana_del_rey_blue_jeans.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Mr. Blue Sky",
      artist: "Electric Light Orchestra",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/a3/6e/74/a36e7450-3818-f2c1-a137-d4ef5934c119/827969448922.jpg/600x600bb.jpg",
      snippet: "/songs/rock/electric_light_orchestra_mr_blue_sky.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Heartbeat",
      artist: "Childish Gambino",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/8f/23/b8/8f23b822-dd02-573a-60d7-b20226819fd1/0892038002411_Cover.jpg/600x600bb.jpg",
      snippet: "/songs/rap/childish_gambino_heartbeat.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-11-06": [
     {
      title: "Lucid Dreams",
      artist: "Juice WRLD",
      cover:  "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/07/2b/a4/072ba4fa-7f4c-f478-6f22-13f9e62ac1be/21UMGIM53733.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/rap/juice_wrld_lucid_dreams.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Shape of My Heart",
      artist: "Sting",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/59/ac/f4/59acf4db-0ea8-a8e5-5607-01e931bb2d58/06UMGIM49867.rgb.jpg/600x600bb.jpg",
      snippet:  "/songs/rock/sting_shape_of_my_heart.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "The Message",
      artist: "Nas",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/b9/eb/cc/b9ebccbc-5ba4-2cdb-5332-b065739abd9a/886444567619.jpg/600x600bb.jpg",
      snippet: "/songs/pop/grandmaster_flash_the_furious_five_the_message2.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
   "2026-11-07": [
     {
      title: "All I Want for Christmas Is You",
      artist:  "Mariah Carey",
      cover:  "a",
      snippet:  "/songs/pop/clay_walker_all_i_want_for_christmas_is_you_feat_mary_elizabeth_walker.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Take Me Out",
      artist: "Franz Ferdinand",
      cover:  "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/83/c6/54/83c6541f-3b90-b46a-b46a-17bf8fd9af16/5034202113645.png/600x600bb.jpg",
      snippet:   "/songs/pop/franz_ferdinand_take_me_out.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Hold On, We're Going Home (feat. Majid Jordan)",
      artist: "Drake",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/51/61/f3/5161f3c4-2292-f035-eb68-6f95bbc9edd6/00602537542338.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/rap/drake_hold_on_we_re_going_home_feat_majid_jordan.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
   "2026-11-08": [
     {
      title: "Sign of the Times",
      artist:  "Harry Styles",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3d/5e/aa/3d5eaaa3-9a86-c264-5cd5-7fac83f99a59/886446451978.jpg/600x600bb.jpg",
      snippet:  "/songs/pop/harry_styles_sign_of_the_times.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title:  "That's All",
      artist: "Genesis",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/8b/7b/ce/8b7bcee5-4c31-aab1-7a65-82e757057e83/mzi.ykiyfzna.jpg/600x600bb.jpg",
      snippet:   "/songs/rock/genesis_that_s_all.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Grill u Gawrona",
      artist: "Białas & Lanek",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/51/61/f3/5161f3c4-2292-f035-eb68-6f95bbc9edd6/00602537542338.rgb.jpg/600x600bb.jpg",
      snippet:  "/songs/Polskie/bialas_lanek_grill_u_gawrona.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-11-09": [
     {
      title: "Girl On Fire",
      artist:  "Alicia Keys",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a7/66/bd/a766bd53-e015-62e7-fbbc-ab7dd628a989/886443653634.jpg/600x600bb.jpg",
      snippet:  "/songs/pop/alicia_keys_girl_on_fire.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title:  "R U Mine?",
      artist: "Arctic Monkeys",
      cover: "/songs/covers/am.jpg",
      snippet:   "/songs/rock/ru_mine.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Money In My Pocket (MOMO)",
      artist:  "MISAMO",
      cover: "/songs/covers/momo.jpg",
      snippet:  "/songs/pop/dennis_brown_money_in_my_pocket.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-11-10": [
     {
      title: "Golden",
      artist:  "HUNTR/X, EJAE, AUDREY NUNA, REI AMI & KPop Demon Hunters Cast",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e1/15/42/e1154273-8ecd-5702-e6e6-597f28001681/25UMGIM82363.rgb.jpg/600x600bb.jpg",
      snippet:   "/songs/pop/huntr_x_ejae_audrey_nuna_rei_ami_kpop_demon_hunters_cast_golden.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title:  "Barracuda",
      artist: "Heart",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/1b/83/f2/1b83f233-20c6-c876-ab7a-15757ad397b1/074643479929.jpg/600x600bb.jpg",
      snippet:  "/songs/rock/heart_barracuda.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "EVIL J0RDAN",
      artist:  "Playboi Carti", 
      cover: "/songs/covers/music.jpg",
      snippet:  "/songs/rap/jordan.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
   "2026-11-11": [
     {
      title: "Trójkąty i Kwadraty",
      artist:  "Dawid Podsiadło",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/7f/62/5c/7f625c86-7d76-0f14-1a7e-d457b3aa23f2/886443733619.jpg/600x600bb.jpg",
      snippet:   "/songs/Polskie/dawid_podsiadlo_trojkaty_i_kwadraty.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title:  "Odchodząc",
      artist: "Republika",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/af/f2/08/aff208a4-bb90-9572-d162-84409ae816fb/724349808454.jpg/600x600bb.jpg",
      snippet:  "/songs/Polskie/republika_odchodzac.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Schodki",
      artist:  "Mata",
      cover: "/songs/covers/100dni.jpg",
      snippet:  "/songs/Polskie/Mata_Schodki.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-11-12": [
     {
      title: "honeybee",
      artist:  "Olivia Rodrigo",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/1d/1b/f9/1d1bf9b1-44c6-9a6c-6ffb-c158488c06ce/26UMGIM39303.rgb.jpg/600x600bb.jpg",
      snippet:   "/songs/pop/olivia_rodrigo_honeybee.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title:  "Smooth Criminal",
      artist: "Alien Ant Farm",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/cb/21/1b/cb211bae-2489-9a14-d719-2722ff13bd2b/26UMGIM78350.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/rock/alien_ant_farm_smooth_criminal_2026_remastered.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Dirty Work",
      artist:  "Aespa", 
      cover: "/songs/covers/dirtywork.jpg",
      snippet:  "/songs/pop/dirty_work.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-11-13": [
     {
      title: "All 'Bout the Money",
      artist:  "Meja",
      cover: "a",
      snippet:   "/songs/rap/gucci_mane_all_about_the_money_feat_rick_ross.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title:  "Stranded",
      artist: "GOJIRA",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/24/cd/f7/24cdf7d0-279d-316e-a39c-51c35e2cce32/016861747947.jpg/600x600bb.jpg",
      snippet: "/songs/rock/gojira_stranded.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "my ex's best friend",
      artist: "mgk & blackbear",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/36/05/c3/3605c3be-9d24-613b-3839-bf1b53670acf/20UMGIM66016.rgb.jpg/600x600bb.jpg",
      snippet:  "/songs/rock/mgk_blackbear_my_ex_s_best_friend.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-11-14": [
     {
      title: "The Ketchup Song (Aserejé) [Spanish Version]",
      artist:  "Las Ketchup",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music62/v4/05/56/27/05562700-1d3a-0f27-9fa3-1fd9cdd05f9f/192562272527.jpg/600x600bb.jpg",
      snippet:   "/songs/pop/las_ketchup_the_ketchup_song_aserej_spanish_version.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title:  "Thnks fr th Mmrs",
      artist: "Fall Out Boy",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/46/de/c9/46dec97f-3420-529c-762c-f83b85f7fb63/07UMGIM15942.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/rock/fall_out_boy_thnks_fr_th_mmrs.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Nuthin’ But a \"G\" Thang",
      artist: "Dr. Dre & Snoop Dogg",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/59/5c/49/595c49ca-20af-1a27-3716-fe1fe481c45e/617513535860_cover.jpg/600x600bb.jpg",
      snippet:   "/songs/rap/dr_dre_snoop_dogg_nuthin_but_a_g_thang.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-11-15": [
     {
      title: "Side to Side (feat. Nicki Minaj)",
      artist:  "Ariana Grande",
      cover: "/songs/covers/woman.jpg",
      snippet:   "/songs/pop/side_to_side.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title:  "Radio Ga Ga",
      artist: "Queen",
      cover: "/songs/covers/works.jpg",
      snippet: "/songs/rock/gaga.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Sucker For Pain (with Logic, Ty Dolla $ign & X Ambassadors)",
      artist: "Lil Wayne, Wiz Khalifa & Imagine Dragons",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/ea/7b/3a/ea7b3a69-b589-603a-037c-b161f328afb1/075679910462.jpg/600x600bb.jpg",
      snippet:  "/songs/rap/lil_wayne_wiz_khalifa_imagine_dragons_sucker_for_pain_with_logic_ty_dolla_ign_x_ambassadors.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-11-16": [
     {
      title: "Please Please Please",
      artist:  "Sabrina Carpenter",
      cover: "/songs/covers/short_sweet.jpg",
      snippet:   "/songs/pop/ppp.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title:  "The Trooper",
      artist: "Iron Maiden",  
      cover: "/songs/covers/piecemind.jpg",
      snippet: "/songs/rock/trooper.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Can't Tell Me Nothing",
      artist: "Kanye West",  
      cover: "/songs/covers/graduation.jpg",
      snippet: "/songs/rap/tell_nothing.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
   "2026-11-17": [
     {
      title: "Where Is my Husband!",
      artist:  "Raye",  
      cover: "/songs/covers/husband.jpg",
      snippet:   "/songs/pop/husband.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title:  "what’s wrong with me",
      artist: "Olivia Rodrigo & Robert Smith",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/1d/1b/f9/1d1bf9b1-44c6-9a6c-6ffb-c158488c06ce/26UMGIM39303.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/pop/olivia_rodrigo_robert_smith_what_s_wrong_with_me.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Body",
      artist: "Don Toliver", 
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/00/c1/dd/00c1dd09-3f86-7288-01dc-63b9f4262f57/075679599377.jpg/600x600bb.jpg",
      snippet: "/songs/rap/don_toliver_body.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-11-18": [
     {
      title: "Die On This Hill",
      artist: "SIENNA SPIRO",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f0/53/d1/f053d15c-e4b0-7577-dc4d-2ab7d192e1b9/25UM1IM42518.rgb.jpg/600x600bb.jpg",
      snippet:   "/songs/pop/sienna_spiro_die_on_this_hill.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title:  "Going Under",
      artist: "Evanescence",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/10/4c/21/104c21e6-9ef0-4d3a-d1bd-d47167f121e5/00601501406300.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/rock/evanescence_going_under.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Can't Hold Us (feat. Ray Dalton)",
      artist: "Macklemore & Ryan Lewis",
      cover: "/songs/covers/heist.jpg",
      snippet: "/songs/pop/cant_hold.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-11-19": [
     {
      title: "Gimme More",
      artist: "Britney Spears",  
      cover: "/songs/covers/blackout.jpg",
      snippet:  "/songs/pop/gimme_more.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title:  "Ruby",
      artist: "Kaiser Chiefs",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/c5/e6/83/c5e6833f-f0c8-a2e1-13b2-ba7e9a170eb5/00602547151865.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/rock/kaiser_chiefs_ruby.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "EASY",
      artist: "LE SSERAFIM",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/22/0f/fd/220ffdbf-152c-5b65-d5af-01256c1328c2/196922796531_Cover.jpg/600x600bb.jpg",
      snippet: "/songs/pop/le_sserafim_easy.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-11-20": [
     {
      title:  "Shotgun",
      artist: "George Ezra",
      cover: "/https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/b0/47/cf/b047cf32-2af6-7ed5-754e-e4eed488be27/886446561875.jpg/600x600bb.jpg",
      snippet:  "/songs/pop/george_ezra_shotgun.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title:  "Lonely Boy",
      artist: "The Black Keys",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/55/39/ca/5539caf8-333e-5ad2-06ca-eaf5d84cd264/mzm.nmxwulyo.jpg/600x600bb.jpg",
      snippet: "/songs/rock/the_black_keys_lonely_boy.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Rzabol w Rapie",
      artist: "Rzabka",
      cover: "/songs/covers/rzabol.png",
      snippet: "/songs/Polskie/RzabolwRapie.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-11-21": [
     {
      title:  "Gone",
      artist: "ROSÉ",
      cover: "/songs/covers/roser.png",
      snippet:  "/songs/pop/ros_gone.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title:  "Scars",
      artist: "Papa Roach",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/99/f2/4e/99f24eba-4414-5f6f-d9c7-5ccdd3809433/15UMGIM34100.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/rock/papa_roach_scars.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "The Way I A",
      artist: "Eminem",
      cover: "/songs/covers/slim_shady.jpg",
      snippet: "/songs/pop/charlie_puth_the_way_i_am.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-11-22": [
     {
      title:  "Hand in My Pocket",
      artist: "Alanis Morissette",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music22/v4/91/8b/72/918b72f8-b9f3-d7b4-75b9-e8400b7a2bbe/mzm.wpmxeayz.jpg/600x600bb.jpg",
      snippet:  "/songs/pop/alanis_morissette_hand_in_my_pocket_acoustic_version.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title:  "Before I Forget",
      artist: "Slipknot",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/7c/5d/17/7c5d174e-f7c5-2fba-04c4-c3d89b605300/016861752347.jpg/600x600bb.jpg",
      snippet: "/songs/rock/slipknot_before_i_forget.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "The Time Is Now",
      artist: "John Cena & Tha Trademarc",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/f7/1a/1b/f71a1bce-ebf2-66cc-e1c8-b2563719dc22/mzi.nzichsfo.jpg/600x600bb.jpg",
      snippet: "/songs/rap/john_cena_tha_trademarc_the_time_is_now.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
   "2026-11-23": [
     {
      title:  "Crush",
      artist: "Jennifer Paige",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/6a/91/35/6a913582-c229-2321-3f82-0009c4058459/00720616217127.rgb.jpg/600x600bb.jpg",
      snippet:  "/songs/pop/jennifer_paige_crush.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title:  "Sleepwalking",
      artist: "Bring Me The Horizon",
      cover: "/songs/covers/sempti.jpg",
      snippet: "/songs/rock/sleepwalking.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "The Spins",
      artist: "Mac Miller",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/47/4a/5f/474a5fa1-692f-7d66-4bac-4db1cfee292d/198009520879.png/600x600bb.jpg",
      snippet: "/songs/rap/cardo_grandz_wokeuplikethis_instrumental.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-11-24": [
     {
      title:  "I Think We're Alone Now",
      artist: "Tiffany",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/c9/c6/14/c9c614af-96b7-4adc-922d-e4cf685a0dfa/06UMGIM07184.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/pop/tiffany_i_think_we_re_alone_now.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title:  "Man In the Box",
      artist: "Alice In Chains",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music/2f/47/fa/mzi.effcotrm.jpg/600x600bb.jpg",
      snippet: "/songs/rock/alice_in_chains_man_in_the_box_live.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Dwutakt",
      artist: "Alberto, Olek",
      cover: "/songs/covers/dwutakt.jpg",
      snippet: "/songs/Polskie/Alberto_Dwutakt.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-11-25": [
     {
      title:  "Don't Start Now",
      artist: "Dua Lipa",
      cover: "/songs/covers/nostalgia.jpg",
      snippet: "/songs/pop/dont_start_now.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title:  "Perfect Strangers",
      artist: "Deep Purple",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/74/2f/93/742f932b-551d-76da-2bd0-c7860b803812/18UMGIM31697.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/rock/deep_purple_perfect_strangers.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Hit 'Em Up",
      artist: "2Pac",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/72/00/89/720089d8-c063-a323-e0cc-de921e50b968/00602527051789.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/rap/2pac_hit_em_up.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
   "2026-11-26": [
     {
      title:  "No Time To Die",
      artist: "Billie Eilish",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/05/68/41/0568414d-c25e-2ffe-2577-960fcc09308f/20UMGIM09330.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/rock/billie_eilish_no_time_to_die.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title:  "Against All Odds (Take a Look at Me Now)",
      artist:  "Phil Collins",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/1c/83/f9/1c83f950-aa62-aeb7-f561-21d9541514ba/dj.wxggooob.jpg/600x600bb.jpg",
      snippet: "/songs/rock/phil_collins_against_all_odds_take_a_look_at_me_now.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "This Is America",
      artist: "Childish Gambino",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/c0/ce/08/c0ce088f-ba0e-fa72-e2e7-a4b11cbc8310/ALT_APPLE_MUSIC_FUTURE_INTERNOS_003-SM_SQUARE_1400x1400px.jpg/600x600bb.jpg",
      snippet: "/songs/pop/childish_gambino_this_is_america_mixed.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-11-27": [
     {
      title:  "Glad You Came",
      artist: "The Wanted",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/6a/ca/bd/6acabd76-3a7a-78dd-c896-c102736fc634/00602537528097.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/pop/the_wanted_glad_you_came.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title:  "Like a Stone",
      artist:  "Audioslave",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Features115/v4/9c/b6/c2/9cb6c246-3626-7789-26a9-79b787e5668d/dj.owymmnty.jpg/600x600bb.jpg",
      snippet: "/songs/rock/audioslave_like_a_stone.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "SAD!",
      artist: "XXXTENTACION",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/f0/b0/21/f0b021d2-8bfb-e2ff-93f9-17c64147f971/18UMGIM14845.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/pop/xxxtentacion_changes.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-11-28": [
     {
      title:  "DESPECHÁ",
      artist: "ROSALÍA",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/6a/ca/bd/6acabd76-3a7a-78dd-c896-c102736fc634/00602537528097.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/pop/rosal_a_despech_remix_mixed.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title:  "Sunshine of Your Love",
      artist: "Cream",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/9f/3f/da/9f3fdaab-98af-bec1-633c-212a2705ccf3/00602537802913.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/rock/cream_sunshine_of_your_love.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Work (feat. Drake)",
      artist: "Rihanna", 
      cover: "/songs/covers/anti.jpg",
      snippet: "/songs/pop/work.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-11-29": [
     {
      title: "Die Young",
      artist: "Kesha",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/52/e4/44/52e44453-abd4-6a0d-195e-7e339dea4525/886443748880.jpg/600x600bb.jpg",
      snippet: "/songs/pop/kesha_die_young.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Way Down We Go",
      artist: "KALEO",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/74/fb/5e/74fb5e22-3a1b-4468-dc14-e097dc635e44/075679911506.jpg/600x600bb.jpg",
      snippet: "/songs/rock/kaleo_way_down_we_go.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Bania U Cygana",
      artist: "ZeRO",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/cb/9e/23/cb9e234d-9dbf-93af-9508-38a8c9dfa05b/192914281627.jpg/600x600bb.jpg",
      snippet: "/songs/Polskie/zero_bania_u_cygana.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
   "2026-11-30": [
     {
      title: "Summertime Sadness",
      artist: "Lana Del Rey",
      cover: "/songs/covers/borndie.jpg",
      snippet:"/songs/pop/zamiataj_sedes.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Blowin' In the Wind",
      artist: "Bob Dylan",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/63/3c/98/633c98ab-b4f3-3f40-798b-bdb49d923468/074640878626.jpg/600x600bb.jpg",
      snippet: "/songs/pop/bob_dylan_blowin_in_the_wind.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Say So",
      artist: "Doja Cat",  
      cover: "/songs/covers/pink.jpg",
      snippet:  "/songs/pop/sayso.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
   "2026-12-02": [
     {
      title: "take me home (4 christmas)",
      artist: "Olivia Rodrigo",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/4f/a6/39/4fa63976-a53a-0084-ef73-b49bc2d8c29e/26UM1IM40331.rgb.jpg/600x600bb.jpg",
      snippet:"/songs/pop/olivia_rodrigo_take_me_home_4_christmas.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "It's Beginning To Look a Lot Like Christmas",
      artist: "Michael Bublé",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/37/2d/6e/372d6e16-7a32-91f0-1a03-0f2d9dbe389e/093624942788.jpg/600x600bb.jpg",
      snippet: "/songs/pop/michael_bubl_it_s_beginning_to_look_a_lot_like_christmas.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Coldest Winter",
      artist: "Kanye West",  
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/4d/75/2d/4d752db1-022d-f65d-40a1-a2390f01427a/13UAEIM26465.rgb.jpg/600x600bb.jpg",
      snippet:  "/songs/rap/kanye_west_coldest_winter.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-12-04": [
     {
      title: "What Was I Made For?",
      artist: "Billie Eilish",
      cover: "/songs/covers/whatwasmade.jpg",
      snippet:"/songs/pop/what_was_made.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Ramble On",
      artist: "Led Zeppelin", 
      cover:"/songs/covers/zeppelin2.jpg",
      snippet: "/songs/rock/ramble_on.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Lalisa",
      artist: "Lisa",  
      cover: "/songs/covers/lisa.jpg",
      snippet:  "/songs/pop/lalisa.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-12-05": [
     {
      title: "Sigma Boy (Сигма Бой)",
      artist: "Betsy & Maria Iankovskaia",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/bd/3b/26/bd3b26a5-c9c7-f458-5be4-0e7f70fe133f/3617663690126.jpg/600x600bb.jpg",
      snippet: "/songs/pop/betsy_maria_iankovskaia_sigma_boy.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Fly Away",
      artist: "Lenny Kravitz", 
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/e6/e6/2b/e6e62b8d-3616-dc96-b65e-9ff31eddecd3/13UABIM59279.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/rock/lenny_kravitz_fly_away.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "7 rings",
      artist: "Ariana Grande",
      cover: "/songs/covers/thanku.jpg",
      snippet:  "/songs/pop/7rings.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-12-06": [
     {
      title: "Santa Tell Me",
      artist: "Ariana Grande", 
      cover: "/songs/covers/santatell.jpg",
      snippet: "/songs/pop/santa_tell.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Santa Claus Is Coming to Town",
      artist: "Frank Sinatra",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/70/28/f8/7028f8d4-6cea-f7b8-937f-8c41792949ad/792755032954_Cover.jpg/600x600bb.jpg",
      snippet: "/songs/pop/martina_mcbride_santa_claus_is_coming_to_town.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Represent",
      artist: "Nas",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/b9/eb/cc/b9ebccbc-5ba4-2cdb-5332-b065739abd9a/886444567619.jpg/600x600bb.jpg",
      snippet:  "/songs/rap/nas_represent.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
   "2026-12-07": [
     {
      title: "Tears",
      artist: "Sabrina Carpenter",
      cover: "/songs/covers/mansbest.jpg",
      snippet: "/songs/pop/tears2.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "People Are Strange",
      artist: "The Doors", 
      cover: "/songs/covers/strange.jpg",
      snippet: "/songs/rock/strange_people.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Impreza",
      artist: "Sobel",
      cover: "/songs/covers/impreza.jpg",
      snippet:  "/songs/Polskie/Sobel_Impreza.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-12-08": [
     {
      title: "Ain't In LA",
      artist: "ADÉLA",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/54/19/e8/5419e883-3cc4-5d8b-a10d-c1fee1f5c969/26UMGIM82372.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/pop/ad_la_ain_t_in_la.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Ain't It Fun",
      artist: "Paramore",  
      cover: "/songs/covers/paramore.jpg",
      snippet: "/songs/pop/aint_fun.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Ain't It Funny",
      artist: "Danny Brown",
      cover: "/songs/covers/atrocity.jpg",
      snippet:  "/songs/pop/jennifer_lopez_ain_t_it_funny_feat_ja_rule_cadillac_tah_murder_remix.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-12-09": [
     {
      title: "Treasure",
      artist: "Bruno Mars",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/15/63/53/156353b8-d45b-a17d-f553-2d125aeb3cb3/075679957474.jpg/600x600bb.jpg",
      snippet: "/songs/pop/bruno_mars_treasure.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Something",
      artist: "The Beatles", 
      cover: "/songs/covers/abbey.jpg",
      snippet: "/songs/rock/something.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "SHEESH",
      artist: "BABYMONSTER",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/fb/68/85/fb68856f-4965-5d30-78ea-fe6bb261f4ff/3000px.jpg/600x600bb.jpg",
      snippet:  "/songs/pop/babymonster_sheesh.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-12-10": [
     {
      title: "Prayer in C (Robin Schulz Radio Edit)",
      artist: "Lilly Wood & The Prick and Robin Schulz",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/d0/34/9b/d0349b33-35fb-8913-8755-08b6a1bdd382/21UMGIM47740.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/pop/lilly_wood_the_prick_and_robin_schulz_prayer_in_c_robin_schulz_radio_edit.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Wicked Game",
      artist: "Chris Isaak",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/2b/55/c2/2b55c258-0f75-bdee-dfce-abdee319a134/825646217687.jpg/600x600bb.jpg",
      snippet: "/songs/rock/chris_isaak_wicked_game.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Pach Pach",
      artist: "Majki & Major SPZ",
      cover: "/songs/covers/pach.jpg",
      snippet:  "/songs/Polskie/pach.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-12-11": [
     {
      title: "This Is For",
      artist: "Twice", 
      cover: "/songs/covers/thisfor.jpg",
      snippet: "/songs/pop/this_for.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Nemo",
      artist: "Nightwish",
      cover: "a",
      snippet: "/songs/rock/malcolm_todd_nemo.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Highest In The Room",
      artist: "Travis Scott",
      cover: "/songs/covers/highestroom.jpg",
      snippet:  "/songs/rap/highest_room.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-12-12": [
     {
      title: "Human",
      artist: "Rag'n'Bone Man",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/cc/81/83/cc818302-ff27-bbbf-195e-f72bb39d32c2/886446364636.jpg/600x600bb.jpg",
      snippet: "/songs/rock/rag_n_bone_man_human.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Ziggy Stardust",
      artist: "David Bowie", 
      cover: "/songs/covers/ziggy.jpg",
      snippet: "/songs/rock/ziggy.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "All Eyez On Me (feat. Big Syke)",
      artist: "2Pac",
      cover: "/songs/covers/eyez.jpg",
      snippet:  "/songs/pop/or3o_all_eyes_on_me.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
    "2026-12-13": [
     {
      title: "Image",
      artist: "Magdalena Bay",
      cover: "/songs/covers/imaginal.jpg",
      snippet: "/songs/pop/image.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Knockin' On Heaven's Door",
      artist: "Guns N' Roses", 
      cover: "/songs/covers/illusion2.jpg",
      snippet: "/songs/rock/knockin_door.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "I Like It",
      artist: "Cardi B, Bad Bunny & J Balvin",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/ca/58/e5/ca58e5e3-acb7-8ca3-6af9-ad63af3b71f1/075679873675.jpg/600x600bb.jpg",
      snippet:  "/songs/rap/cardi_b_bad_bunny_j_balvin_i_like_it.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
   "2026-12-14": [
     {
      title: "Headphones On",
      artist: "Addison Rae",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b9/e4/55/b9e455ae-2c1a-2668-c3e1-80cbfd0a5300/196872986006.jpg/600x600bb.jpg",
      snippet: "/songs/pop/addison_rae_headphones_on.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "That's All",
      artist: "Genesis", 
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/8b/7b/ce/8b7bcee5-4c31-aab1-7a65-82e757057e83/mzi.ykiyfzna.jpg/600x600bb.jpg",
      snippet: "/songs/rock/genesis_that_s_all.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "rockstar (feat. 21 Savage)",
      artist: "Post Malone",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/55/9f/fb/559ffb75-3c00-abd6-7b1f-8b6b1518b173/18UMGIM22101.rgb.jpg/600x600bb.jpg",
      snippet:  "/songs/rap/post_malone_rockstar_feat_21_savage.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
   "2026-12-15": [
     {
      title: "The Fate Of Ophelia",
      artist: "Taylor Swift",
      cover: "/songs/covers/showgirl.jpg",
      snippet: "/songs/pop/ophelia.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Change (In the House of Flies)",
      artist: "Deftones", 
      cover: "/songs/covers/pony.jpg",
      snippet: "/songs/rock/change.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "It's Tricky",
      artist: "Run-DMC",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/00/3f/21/003f21c0-6bc3-dbed-7081-04ffaf172016/078221640824.jpg/600x600bb.jpg",
      snippet:  "/songs/rap/run_dmc_it_s_tricky.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
   "2026-12-16": [
     {
      title: "Sofia",
      artist: "Clairo",
      cover: "/songs/covers/immunity.jpg",
      snippet: "/songs/pop/sofia.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Psycho Killer",
      artist: "Talking Heads", 
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music/y2004/m08/d17/h21/s06.xwrnkppg.jpg/600x600bb.jpg",
      snippet: "/songs/rock/talking_heads_psycho_killer.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Just Can't Get Enough",
      artist: "Black Eyed Peas", 
      cover: "/songs/covers/beginning.jpg",
      snippet:  "/songs/pop/cant_enough.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
   "2026-12-17": [
     {
      title: "Bored",
      artist: "Billie Eilish",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/85/be/22/85be22e4-b915-5318-847b-cc438fa8e535/17UMGIM86543.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/rock/billie_eilish_bored.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Sweet Caroline",
      artist: "Neil Diamond",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/ef/46/dc/ef46dc23-467a-7a23-aefb-c3baf4ccdbbc/14UMGIM25084.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/pop/neil_diamond_sweet_caroline_single_version.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Fancy (feat. Charli XCX)",
      artist: "Iggy Azalea",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/32/64/0d/32640dc0-879a-2771-cfe7-91ea4568436a/14UMGIM08058.rgb.jpg/600x600bb.jpg",
      snippet:  "/songs/rap/iggy_azalea_fancy_feat_charli_xcx.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-12-18": [
     {
      title: "Stateside (with Zara Larsson)",
      artist: "PinkPantheress",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b0/d2/bb/b0d2bb76-41a2-1bb1-586c-107b63e4181d/5026854077819.jpg/600x600bb.jpg",
      snippet:  "/songs/pop/pinkpantheress_stateside_with_zara_larsson.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Nookie",
      artist: "Limp Bizkit", 
      cover: "/songs/covers/significant.jpg",
      snippet: "/songs/rock/nookie.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "The Real Slim Shady",
      artist: "Eminem", 
      cover: "/songs/covers/marshall.jpg",
      snippet:  "/songs/rap/real_slim.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-12-19": [
     {
      title: "Habits (Stay High)",
      artist: "Tove Lo",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b0/d2/bb/b0d2bb76-41a2-1bb1-586c-107b63e4181d/5026854077819.jpg/600x600bb.jpg",
      snippet:  "/songs/rock/tove_lo_habits_stay_high.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Ain't Talkin' 'Bout Love",
      artist: "Van Halen", 
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/7a/ef/88/7aef88ad-25aa-be91-eb78-8917c3f114f7/603497894130.jpg/600x600bb.jpg",
      snippet: "/songs/rock/van_halen_ain_t_talkin_bout_love.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Type Shit",
      artist: "Future, Metro Boomin, Travis Scott & Playboi Carti",
      cover: "/songs/covers/wedonttrust.jpg",
      snippet: "/songs/rap/type_shit.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
    "2026-12-20": [
     {
      title: "Sour Candy",
      artist: "Lady Gaga & BLACKPINK",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b0/d2/bb/b0d2bb76-41a2-1bb1-586c-107b63e4181d/5026854077819.jpg/600x600bb.jpg",
      snippet:  "/songs/pop/sour_candy.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "T.N.T.",
      artist: "AC/DC",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/7a/ef/88/7aef88ad-25aa-be91-eb78-8917c3f114f7/603497894130.jpg/600x600bb.jpg",
      snippet: "/songs/rock/tnt.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "All Girls Are the Same",
      artist: "Juice WRLD",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/07/2b/a4/072ba4fa-7f4c-f478-6f22-13f9e62ac1be/21UMGIM53733.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/rap/juice_wrld_all_girls_are_the_same.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-12-21": [
     {
      title: "Like a G6",
      artist: "Far East Movement, The Cataracs & Dev",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/5f/69/26/5f6926ea-5a7f-17d9-25ce-dbcddfbc14d8/10UMGIM25431.rgb.jpg/600x600bb.jpg",
      snippet:  "/songs/pop/far_east_movement_the_cataracs_dev_like_a_g6.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "My Hero",
      artist: "Foo Fighters",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/68/f5/86/68f586ca-a375-9965-a864-9e227e77ef5b/884977570328.jpg/600x600bb.jpg",
      snippet: "/songs/rock/foo_fighters_my_hero.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "All Falls Down",
      artist: "Kanye West",
      cover: "/songs/covers/college.jpg",
      snippet: "/songs/rap/falls_down.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
   "2026-12-22": [
     {
      title: "Maps",
      artist: "Maroon 5",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/0d/f0/8b/0df08b64-3743-4ae0-f3cc-1314716d841d/14UMGIM31675.rgb.jpg/600x600bb.jpg",
      snippet:  "/songs/pop/maroon_5_maps.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Heart of Glass",
      artist: "Blondie",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/2f/0b/25/2f0b252d-838e-4f19-3c08-91e49b269564/15UMGIM18445.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/pop/blondie_heart_of_glass.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "The Time Is Now",
      artist: "John Cena & Tha Trademarc",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/f7/1a/1b/f71a1bce-ebf2-66cc-e1c8-b2563719dc22/mzi.nzichsfo.jpg/600x600bb.jpg",
      snippet: "/songs/rap/john_cena_tha_trademarc_the_time_is_now.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
   "2026-12-24": [
     {
      title: "Winter Wonderland",
      artist: "Laufey",
      cover:  "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/95/e5/49/95e549de-b4c7-b6a8-72ca-d30000bab9ac/4050538854701.jpg/600x600bb.jpg",
      snippet:  "/songs/pop/backstreet_boys_winter_wonderland.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Driving Home for Christmas",
      artist: "Chris Rea",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/32/15/fb/3215fb5d-cc57-12f8-8cd9-b0147e9021b2/809274212825.jpg/600x600bb.jpg",
      snippet: "/songs/rock/chris_rea_driving_home_for_christmas.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Zaśnieżone miasta",
      artist: "Gromee & Sound'n'Grace",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/cd/a6/9d/cda69dad-f4cd-de3c-5441-5e9f4587be96/0000408827711.jpg/600x600bb.jpg",
      snippet: "/songs/pop/gromee_sound_n_grace_zasniezone_miasta.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-12-25": [
     {
      title: "Merry Christmas Everyone",
      artist: "Shakin' Stevens",
      cover:  "https://is1-ssl.mzstatic.com/image/thumb/Music/fc/91/b9/mzi.ntawvhlc.jpg/600x600bb.jpg",
      snippet: "/songs/rock/shakin_stevens_merry_christmas_everyone.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Rockin' Around the Christmas Tree (Single)",
      artist: "Brenda Lee",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/d4/ea/6b/d4ea6b89-f9ac-f476-270d-66931315bc4c/06UMGIM02727.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/pop/brenda_lee_rockin_around_the_christmas_tree_single.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Dzień Jeden w Roku",
      artist: "Czerwone Gitary",
      cover: "a",
      snippet: "/songs/pop/dzienwroku.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-12-26": [
     {
      title: "Underneath the Tree",
      artist: "Kelly Clarkson",
      cover:  "https://is1-ssl.mzstatic.com/image/thumb/Music/fc/91/b9/mzi.ntawvhlc.jpg/600x600bb.jpg",
      snippet: "/songs/pop/kelly_clarkson_underneath_the_tree.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Jingle Bell Rock",
      artist: "Bobby Helms",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/ef/1a/c2/ef1ac2d5-7f9e-fa8b-3f9c-5cac6a56a1ca/24UMGIM45455.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/pop/bobby_helms_jingle_bell_rock.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Z kopyta kulig rwie",
      artist: "Skaldowie",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/c3/64/18/c364184b-2bac-2ccc-a00a-7a977c68cc7b/cover.jpg/600x600bb.jpg",
      snippet: "/songs/pop/skaldowie_z_kopyta_kulig_rwie.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-12-27": [
     {
      title: "Back To Black",
      artist: "Amy Winehouse",
      cover:  "https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/cd/6c/11/cd6c11b3-6300-0a29-d211-855847ed2c8c/00602547505040.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/pop/amy_winehouse_back_to_black_original_demo.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "I Know It's Over",
      artist: "The Smiths",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/1a/e8/70/1ae870c3-b402-096b-c4c4-8022af5a2ed9/745099189662.jpg/600x600bb.jpg",
      snippet: "/songs/rock/the_smiths_i_know_it_s_over.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Come & Go",
      artist: "Juice WRLD & Marshmello",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/39/b1/1e/39b11eef-4709-bf53-2b5b-7954d2782496/20UMGIM58296.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/rap/juice_wrld_marshmello_come_go.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-12-29": [
     {
      title: "Pon de Replay",
      artist: "Rihanna",
      cover:  "/songs/covers/musicsun.jpg",
      snippet: "/songs/pop/pon_replay.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Let It Happen",
      artist: "Tame Impala", 
      cover: "/songs/covers/currents.jpg",
      snippet: "/songs/pop/let_happen.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "bad idea",
      artist: "Ariana Grande",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/e4/06/d3/e406d3d8-2507-e585-c919-60bc5446985c/19UMGIM03689.rgb.jpg/600x600bb.jpg",
      snippet: "/songs/pop/ariana_grande_bad_idea.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-12-30": [
     {
      title: "...Baby One More Time",
      artist: "Britney Spears", 
      cover:  "/songs/covers/moretime.jpg",
      snippet: "/songs/pop/baby_more_time.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Time is Running Out",
      artist: "Muse",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/4a/73/ab/4a73abdf-1d55-b3fe-484d-e023a507428e/5054197904233.jpg/600x600bb.jpg",
      snippet: "/songs/rock/muse_time_is_running_out.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "About Damn Time",
      artist: "Lizzo",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/b8/20/f9/b820f951-e53c-93bf-e75d-33df6165e7c1/075679736109.jpg/600x600bb.jpg",
      snippet: "/songs/pop/lizzo_about_damn_time.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2026-12-31": [
     {
      title: "Last Friday Night (T.G.I.F.)",
      artist: "Katy Perry",
      cover:  "/songs/covers/teenagedream.jpg",
      snippet: "/songs/pop/last_friday.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "The Final Countdown",
      artist: "Europe",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/00/4d/a9/004da9d2-9b4f-99f4-d396-72ec786fb88c/696998575721.jpg/600x600bb.jpg",
      snippet: "/songs/rock/europe_the_final_countdown.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Bye Bye Bye",
      artist: "*NSYNC",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/36/22/d6/3622d665-873c-57b8-392b-971292e6086f/012414170224.jpg/600x600bb.jpg",
      snippet: "/songs/pop/nsync_bye_bye_bye.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
  "2027-01-01": [
     {
      title: "Hello",
      artist: "Adele",
      cover:  "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/08/8c/24/088c2405-2e33-801b-5c38-e967f2c01e69/191404113974.png/600x600bb.jpg",
      snippet: "/songs/pop/adele_hello.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Welcome to the Black Parade",
      artist: "My Chemical Romance",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/7e/ac/69/7eac6998-7fa4-f1ab-9601-e8b791c736fa/mzi.fbpszunc.jpg/600x600bb.jpg",
      snippet: "/songs/rock/my_chemical_romance_welcome_to_the_black_parade.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Kitty (MOMO)",
      artist: "MISAMO",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/5b/04/f4/5b04f4a5-cd9d-c82c-2594-6ea28eed92c5/5026854408385.jpg/600x600bb.jpg",
      snippet: "/songs/pop/misamo_kitty_momo.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
   "2027-01-02": [
     {
      title: "Positions",
      artist: "Ariana Grande",
      cover:  "/songs/covers/positions.jpg",
      snippet: "/songs/pop/positions.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "Back to the Old House",
      artist: "The Smiths",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/fb/73/d5/fb73d503-8e0a-c17f-7f34-ac5a566a192d/825646642847.jpg/600x600bb.jpg",
      snippet: "/songs/rock/the_smiths_back_to_the_old_house.mp3",
      dailyCategory: "Rock",
    },
    {
      title: "Praise The Lord (Da Shine) [feat. Skepta]",
      artist: "A$AP Rocky",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/d3/91/9c/d3919c54-3426-07a2-91a4-b4e46b2a8d34/886447076453.jpg/600x600bb.jpg",
      snippet: "/songs/rap/a_ap_rocky_praise_the_lord_da_shine_feat_skepta.mp3",
      categories: ["rap"],
      dailyCategory: "Rap",
    },
  ],
};

const LEVELS = [
  { label: "0.1s", time: 0.2, displayTime: 0.1 },
  { label: "0.5s", time: 0.5, displayTime: 0.5 },
  { label: "1s", time: 1, displayTime: 1 },
  { label: "2s", time: 2, displayTime: 2 },
  { label: "4s", time: 4, displayTime: 4 },
  { label: "8s", time: 8, displayTime: 8 },
  { label: "15s", time: 15, displayTime: 15 },
  { label: "30s", time: 30, displayTime: 30 },
];

const CATEGORY_NAMES = {
  all: "All",
  pop: "Pop",
  rock: "Rock",
  rap: "Rap",
  polish_all: "Polskie",
  polish_pop: "Polskie Pop",
  polish_rock: "Polskie Rock",
  polish_rap: "Polskie Rap",
};

const CHRISTMAS_SONGS = [
  {
   "title": "Santa Tell Me",
    "artist": "Ariana Grande",  
    "categories": ["Pop", "Pop 10s"],
    "snippet": "/songs/pop/santa_tell.mp3",
    "cover": "/songs/covers/santatell.jpg"
  },
  {
    "title": "It's the Most Wonderful Time of the Year",
    "artist": "Andy Williams",
    "categories": ["Pop", "Pop 60s"],
    "snippet": "/songs/pop/andy_williams_it_s_the_most_wonderful_time_of_the_year.mp3",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/d9/84/16/d98416a4-d960-4602-8f2c-4f03165d434d/mzi.hohpjzfa.jpg/600x600bb.jpg"
  },
  {
    "title": "Rockin' Around the Christmas Tree (Single)",
    "artist": "Brenda Lee",
    "categories": ["Pop", "Pop 50s"],
    "snippet": "/songs/pop/brenda_lee_rockin_around_the_christmas_tree_single.mp3",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/d4/ea/6b/d4ea6b89-f9ac-f476-270d-66931315bc4c/06UMGIM02727.rgb.jpg/600x600bb.jpg"
  },
  {
    "title": "Driving Home for Christmas",
    "artist": "Chris Rea",
    "categories": ["Rock", "Rock 80s"],
    "snippet": "/songs/rock/chris_rea_driving_home_for_christmas.mp3",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/32/15/fb/3215fb5d-cc57-12f8-8cd9-b0147e9021b2/809274212825.jpg/600x600bb.jpg"
  },
  {
    "title": "Kto Wie?",
    "artist": "De Su",
    "categories": ["Pop", "Pop 00s"],
    "snippet": "/songs/pop/de_su_kto_wie.mp3",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/fc/a4/24/fca4247c-77cb-2240-9950-ae9aa5990f13/7333596810658.jpg/600x600bb.jpg"
  },
  {
    "title": "Let It Snow (feat. Brian McKnight)",
    "artist": "Dean Martin",
    "categories": ["Pop", "Pop 90s"],
    "snippet": "/songs/pop/boyz_ii_men_let_it_snow_feat_brian_mcknight_remastered_2024.mp3",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/fe/86/29/fe8629ff-c42a-f3cc-a482-aae1518d88c4/24UM1IM08706.rgb.jpg/600x600bb.jpg"
  },
  {
    "title": "Happy Xmas (War Is Over)",
    "artist": "John Lennon & Yoko Ono",
    "categories": ["Rock", "Rock 70s"],
    "snippet": "/songs/rock/john_lennon_yoko_ono_happy_xmas_war_is_over_the_ultimate_mix.mp3",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/10/a0/94/10a094fd-a25a-c83f-512e-14f3020f8f3b/20UMGIM66609.rgb.jpg/600x600bb.jpg"
  },
  {
    "title": "Underneath the Tree",
    "artist": "Kelly Clarkson",
    "categories": ["Pop", "Pop 10s"],
    "snippet": "/songs/pop/kelly_clarkson_underneath_the_tree.mp3",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music/v4/ee/40/2d/ee402d50-4a55-bcbe-b71c-6690784d4d37/886444201209.jpg/600x600bb.jpg"
  },
  {
    "title": "Winter Wonderland",
    "artist": "Laufey",
    "categories": ["Pop", "Pop 20s"],
    "snippet": "/songs/pop/backstreet_boys_winter_wonderland.mp3",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/95/e5/49/95e549de-b4c7-b6a8-72ca-d30000bab9ac/4050538854701.jpg/600x600bb.jpg"
  },
  {
    "title": "A Nonsense Christmas",
    "artist": "Sabrina Carpenter",
    "categories": ["Pop", "Pop 20s"],
    "snippet": "/songs/pop/sabrina_carpenter_a_nonsense_christmas.mp3",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/31/b5/25/31b525da-43ea-164e-3a6a-92dd263e731b/22UM1IM40473.rgb.jpg/600x600bb.jpg"
  },
  {
    "title": "Merry Christmas Everyone",
    "artist": "Shakin' Stevens",
    "categories": ["Rock", "Rock 80s"],
    "snippet": "/songs/rock/shakin_stevens_merry_christmas_everyone.mp3",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music/fc/91/b9/mzi.ntawvhlc.jpg/600x600bb.jpg"
  },
  {
    "title": "Snowman",
    "artist": "Sia",
    "categories": ["Pop", "Pop 10s"],
    "snippet": "/songs/pop/sia_snowman.mp3",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/85/c3/21/85c32113-1c4c-571c-7602-88f568d8081c/075679861016.jpg/600x600bb.jpg"
  },
  {
    "title": "Z kopyta kulig rwie",
    "artist": "Skaldowie",
    "categories": ["Pop", "Pop 00s"],
    "snippet": "/songs/pop/skaldowie_z_kopyta_kulig_rwie.mp3",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/c3/64/18/c364184b-2bac-2ccc-a00a-7a977c68cc7b/cover.jpg/600x600bb.jpg"
  },
   {
      title: "take me home (4 christmas)",
      artist: "Olivia Rodrigo",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/4f/a6/39/4fa63976-a53a-0084-ef73-b49bc2d8c29e/26UM1IM40331.rgb.jpg/600x600bb.jpg",
      snippet:"/songs/pop/olivia_rodrigo_take_me_home_4_christmas.mp3",
      categories: ["pop"],
      dailyCategory: "Pop",
    },
   {
      title: "It's Beginning To Look a Lot Like Christmas",
      artist: "Michael Bublé",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/37/2d/6e/372d6e16-7a32-91f0-1a03-0f2d9dbe389e/093624942788.jpg/600x600bb.jpg",
      snippet: "/songs/pop/michael_bubl_it_s_beginning_to_look_a_lot_like_christmas.mp3",
      dailyCategory: "Rock",
    },
    {
    "title": "Jingle Bell Rock",
    "artist": "Bobby Helms",
    "categories": ["Pop", "Pop 60s"],
    "snippet": "/songs/pop/bobby_helms_jingle_bell_rock.mp3",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/ef/1a/c2/ef1ac2d5-7f9e-fa8b-3f9c-5cac6a56a1ca/24UMGIM45455.rgb.jpg/600x600bb.jpg"
  },
  {
    "title": "Zaśnieżone miasta",
    "artist": "Gromee & Sound'n'Grace",
    "categories": ["Pop", "Pop 10s"],
    "snippet": "/songs/pop/gromee_sound_n_grace_zasniezone_miasta.mp3",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/cd/a6/9d/cda69dad-f4cd-de3c-5441-5e9f4587be96/0000408827711.jpg/600x600bb.jpg"
  },
  {
    "title": "Carol of the Bells",
    "artist": "John Williams",
    "categories": ["Pop", "Pop 90s"],
    "snippet": "/songs/pop/john_williams_carol_of_the_bells.mp3",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/9c/01/3b/9c013b6d-a316-3119-a94a-c2ef2fbfbefa/886445465518.jpg/600x600bb.jpg"
  },
  {
    "title": "Feliz Navidad",
    "artist": "José Feliciano",
    "categories": ["Pop", "Pop 70s"],
    "snippet": "/songs/pop/jos_feliciano_feliz_navidad.mp3",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/cf/a7/f8/cfa7f807-e9a6-758d-97e0-f1cd843b5a20/mzi.vcbwvmqu.jpg/600x600bb.jpg"
  },
  {
    "title": "Dzień Jeden w Roku",
    "artist": "Czerwone Gitary",
    "categories": ["Pop", "Pop 70s"],
    "snippet": "/songs/pop/dzienwroku.mp3",
    "cover": "a"
  }
];

const simplifyText = (text) => {
  if (!text) return "";
  return text
    .toLowerCase()
    .replace(/\s*[\(\[][^)]*[\)\]]\s*/g, "")
    .replace(/[.,/#!$%^&*;:{}=\-_`~]/g, "")
    .trim();
};

function getManualDailySongs() {
  const today = new Date();
  const polandTime = new Date(today.toLocaleString("en-US", { timeZone: "Europe/Warsaw" }));
  const dateKey = polandTime.toISOString().split("T")[0];
  return typeof manualDaily !== 'undefined' ? manualDaily[dateKey] : null;
}

// --- KOMPONENT WYKRESU (Zintegrowany z widokiem końca gry) ---
function GuessChart({ stats, currentLevel }) {
  if (!stats) return <div style={{ marginTop: 20, color: "#888" }}>Ładowanie statystyk...</div>;
  const levelsOrder = ["0.1s", "0.5s", "1s", "2s", "4s", "8s", "15s", "30s", "fail"];
  const maxHits = Math.max(...Object.values(stats.distribution || {}), 1);

  return (
    <div style={{ marginTop: 25, background: "#1a1a1a", padding: "20px", borderRadius: "15px", width: "100%", maxWidth: "350px", border: "1px solid #333", marginLeft: "auto", marginRight: "auto" }}>
      <p style={{ color: "#888", marginBottom: 15, fontSize: "0.8rem", fontWeight: "bold" }}>GUESS DISTRIBUTION (Total: {stats.total})</p>
      {levelsOrder.map((lvl) => {
        const count = stats.distribution[lvl] || 0;
        const percentage = (count / maxHits) * 100;
        const isPlayerLevel = lvl === currentLevel;
        return (
          <div key={lvl} style={{ display: "flex", alignItems: "center", marginBottom: 8, gap: 10 }}>
            <div style={{ width: 30, fontSize: "0.7rem", color: isPlayerLevel ? "#4caf50" : "#888", fontWeight: isPlayerLevel ? "bold" : "normal" }}>
              {lvl === "fail" ? "X" : lvl.replace("s", "")}
            </div>
            <div style={{ flex: 1, background: "#2a2a2a", borderRadius: 4, height: 18 }}>
              <div style={{ 
                width: count > 0 ? `${percentage}%` : "5%", 
                height: "100%", 
                background: isPlayerLevel ? "#4caf50" : "#555",
                borderRadius: 4,
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                paddingRight: 5,
                fontSize: "0.65rem",
                color: "white",
                minWidth: "20px",
                transition: "width 0.8s ease-out"
              }}>
                {count}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function App() {
  const [mode, setMode] = useState("menu"); 
  const [category, setCategory] = useState(null);
  const [filteredSongs, setFilteredSongs] = useState([]);
  const [currentSong, setCurrentSong] = useState(null);
  const [snippetIndex, setSnippetIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [userGuess, setUserGuess] = useState("");
  const [isCorrect, setIsCorrect] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [isFullPlaying, setIsFullPlaying] = useState(false);
  const [wrongAnswers, setWrongAnswers] = useState([]);
  const [dailySongs, setDailySongs] = useState([]);
  const [dailyIndex, setDailyIndex] = useState(0);
  const [dailyComplete, setDailyComplete] = useState(false);
  const [noDaily, setNoDaily] = useState(false);
  const [stats, setStats] = useState(null);
  const [volume, setVolume] = useState(1);
  const [lastSnippetIndex, setLastSnippetIndex] = useState(-1); // ostatni próg
const [hasPlayedCurrentLevel, setHasPlayedCurrentLevel] = useState(false); // czy odtworzono już ten poziom
const [fullCurrentTime, setFullCurrentTime] = useState(0);
const [fullDuration, setFullDuration] = useState(0);

  const audioRef = useRef(null);
  const intervalRef = useRef(null);
  const timeoutRef = useRef(null);

  const finishGame = async (song, levelLabel) => {
    try {
      // Równoległe wysyłanie i pobieranie dla zerowego lagu
      const [_, fetchRes] = await Promise.all([
        fetch("/.netlify/functions/save-stat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ songKey: song.snippet, title: song.title, level: levelLabel })
        }),
        fetch(`/.netlify/functions/get-stats?songKey=${encodeURIComponent(song.snippet)}`)
      ]);
      const data = await fetchRes.json();
      setStats(data);
    } catch (err) {
      console.error("❌ Błąd statystyk:", err);
    }
  };

  const clearTimers = () => {
    clearInterval(intervalRef.current);
    clearTimeout(timeoutRef.current);
  };

  const startNewSong = (songsList) => {
    const list = songsList || filteredSongs;
    if (!list || list.length === 0) return;
    const idx = Math.floor(Math.random() * list.length);
    const song = list[idx];
    setCurrentSong(song);
    setSnippetIndex(0);
    setFullCurrentTime(0);
    setFullDuration(0);
    setIsFullPlaying(false);
    setCurrentTime(0);          // ✅ reset paska
    setLastSnippetIndex(-1);    // ✅ reset logiki progów
    setHasPlayedCurrentLevel(false);
    setIsCorrect(false);
    setGameOver(false);
    setIsPlaying(false);
    setWrongAnswers([]);
    setStats(null);
    clearTimers();
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  const selectCategory = (cat) => {
    const allSongs = Array.isArray(songsData) ? songsData : songsData.songs;
    let filtered = [];
    const isPolish = (song) =>
  song?.categories?.some(c => c.toLowerCase().startsWith("polsk"));
  if (cat === "all") {
  filtered = allSongs.filter(song => !isPolish(song));
    } else if (cat.startsWith("polish")) {
      filtered = allSongs.filter(s => s?.categories?.some(c => c.toLowerCase().startsWith("polsk")));
      if (cat === "polish_pop") filtered = filtered.filter(s => s.categories.includes("Polskie Pop"));
      if (cat === "polish_rock") filtered = filtered.filter(s => s.categories.includes("Polskie Rock"));
      if (cat === "polish_rap") filtered = filtered.filter(s => s.categories.includes("Polskie Rap"));
    } else {
    filtered = allSongs.filter(
      s =>
        !isPolish(s) &&
        s?.categories?.some(c => c.toLowerCase().includes(cat.toLowerCase()))
   );
  }
    if (!filtered.length) return;
    setCategory(cat); 
    setFilteredSongs(filtered);
    setMode("category");
    startNewSong(filtered);
  };

  const startDaily = () => {
    const todayDaily = getManualDailySongs();
    if (!todayDaily) return setNoDaily(true);
    setDailySongs(todayDaily);
    setDailyIndex(0);
    setCurrentSong(todayDaily[0]);
    setMode("daily");
    setDailyComplete(false);
    setNoDaily(false);
  };

  const startChristmas = () => {
    if (!CHRISTMAS_SONGS.length) return;
    const queue = [...CHRISTMAS_SONGS].sort(() => Math.random() - 0.5);
    setDailySongs(queue);
    setDailyIndex(0);
    setCurrentSong(queue[0]);
    setMode("christmas");
    setDailyComplete(false);
    setSnippetIndex(0);
    setFullCurrentTime(0);
    setFullDuration(0);
    setIsFullPlaying(false);
    setCurrentTime(0);
    setLastSnippetIndex(-1);
    setHasPlayedCurrentLevel(false);
    setIsCorrect(false);
    setGameOver(false);
    setIsPlaying(false);
    setWrongAnswers([]);
    setStats(null);
    clearTimers();
  };

 const playSnippet = () => {
  if (!currentSong) return;
  const level = LEVELS[snippetIndex];
  const audio = audioRef.current;

  let startTime = currentTime; // <-- KLUCZOWA ZMIANA

  if (snippetIndex !== lastSnippetIndex) {
    // nowy próg → kontynuuj od aktualnego czasu zamiast od końca poprzedniego
    setHasPlayedCurrentLevel(true);
  } else {
    // ten sam próg → od początku
    startTime = 0;
    setHasPlayedCurrentLevel(false);
  }

  audio.currentTime = startTime;
  audio.play();
  setIsPlaying(true);
  setCurrentTime(startTime);

  const remainingTime = level.time - startTime;

  timeoutRef.current = setTimeout(() => stopSnippet(), remainingTime * 1000);
  intervalRef.current = setInterval(() => setCurrentTime(t => t + 0.1), 100);

  setLastSnippetIndex(snippetIndex);
};

 const stopSnippet = () => {
  if (!audioRef.current) return;

  audioRef.current.pause();
  setIsPlaying(false);
  clearTimers();

  const level = LEVELS[snippetIndex];

  // ustawiamy tylko jeśli faktycznie dotarliśmy do końca progu
  setCurrentTime(prev => Math.max(prev, level.time));
};

  const handleGuess = () => {
    const parts = userGuess.split(" - ");
    const simplifiedTitleGuess = simplifyText(parts[0]);
    const simplifiedTitleCorrect = simplifyText(currentSong.title);
    const simplifiedArtistGuess = simplifyText(parts[1]);
    const simplifiedArtistCorrect = simplifyText(currentSong.artist);

    const titleMatches = simplifiedTitleGuess === simplifiedTitleCorrect;
    const artistMatches = Boolean(simplifiedArtistGuess) && simplifiedArtistGuess === simplifiedArtistCorrect;

    if (titleMatches && artistMatches) {
      setIsCorrect(true);
      stopSnippet();
      finishGame(currentSong, LEVELS[snippetIndex].label);
    } else {
      setWrongAnswers(prev => [...prev, { title: userGuess, artistCorrect: artistMatches }]);
      skipToNext();
    }
    setUserGuess("");
  };

  const skipToNext = () => {
  if (snippetIndex >= LEVELS.length - 1) {
    stopSnippet();
    setGameOver(true);
    finishGame(currentSong, "fail");
    return;
  }

  const nextIndex = snippetIndex + 1;
  setSnippetIndex(nextIndex);

  const nextLevel = LEVELS[nextIndex];

  if (isPlaying) {
    clearTimeout(timeoutRef.current);

    const remainingTime = nextLevel.time - currentTime;

    timeoutRef.current = setTimeout(() => {
      stopSnippet();
    }, remainingTime * 1000);
  }

  setHasPlayedCurrentLevel(false);
};

  const giveUp = () => {
    stopSnippet();
    setGameOver(true);
    finishGame(currentSong, "fail");
  };

  const playFullSong = () => {
  if (!audioRef.current) return;
  audioRef.current.pause();
  audioRef.current.currentTime = 0;
  audioRef.current.play();
  setIsFullPlaying(true);
};

  const stopFullSong = () => {
    audioRef.current.pause();
    setIsFullPlaying(false);
  };

  const nextDailySong = () => {
    if (dailyIndex < dailySongs.length - 1) {
      const next = dailyIndex + 1;
      setDailyIndex(next);
      setCurrentSong(dailySongs[next]);
      setSnippetIndex(0);
      setFullCurrentTime(0);
      setFullDuration(0);
      setIsFullPlaying(false);
      setCurrentTime(0);          // ✅ reset paska
      setLastSnippetIndex(-1);
      setHasPlayedCurrentLevel(false);
      setIsCorrect(false);
      setGameOver(false);
      setWrongAnswers([]);
      setStats(null);
    } else setDailyComplete(true);
  };

  const displayedTime = (() => {
    const level = LEVELS[snippetIndex];
    const scaled = currentTime * (level.displayTime / level.time);
    return scaled > level.displayTime ? level.displayTime : scaled;
  })();

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", minHeight: "100vh", color: "white", background: "#222", padding: 20 }}>
      <h1 style={{ fontSize: "2.5rem", marginBottom: 20 }}>🎵 SongGuess 🎵</h1>

      {mode === "menu" && (
        <div style={{ marginTop: 20 }}>
          <h2>Wybierz kategorię:</h2>
          <button onClick={() => selectCategory("all")} style={{ margin: 8 }}>🎧 All</button>
          <button onClick={() => selectCategory("pop")} style={{ margin: 8 }}>🎤 Pop</button>
          <button onClick={() => selectCategory("rock")} style={{ margin: 8 }}>🎸 Rock</button>
          <button onClick={() => selectCategory("rap")} style={{ margin: 8 }}>🧢 Rap</button>
          <div style={{ marginTop: 30 }}>
  <h3 style={{ color: "#aaa", display: "flex", alignItems: "center", gap: "8px", justifyContent: "center" }}>
  <img
    src="https://flagcdn.com/w40/pl.png"
    alt="PL"
    width={22}
    height={16}
    style={{ display: "inline-block", verticalAlign: "middle" }}
  />
  Polskie
</h3>
            <button onClick={() => selectCategory("polish_all")} style={{ margin: 8 }}>🎧 Polskie</button>
            <button onClick={() => selectCategory("polish_pop")} style={{ margin: 8 }}>🎤 Polski Pop</button>
            <button onClick={() => selectCategory("polish_rock")} style={{ margin: 8 }}>🎸 Polski Rock</button>
            <button onClick={() => selectCategory("polish_rap")} style={{ margin: 8 }}>🧢 Polski Rap</button>
          </div>
          <div style={{ marginTop: 30 }}>
            <h3 style={{ color: "#aaa" }}>🎄 Świąteczne</h3>
            <button onClick={startChristmas} style={{ margin: 8 }}>🎄 Świąteczne</button>
          </div>
          <button onClick={startDaily} style={{ background: "#8b5cf6", color: "white", padding: "10px 16px", borderRadius: 10, fontWeight: "bold", border: "none", cursor: "pointer", marginTop: 30 }}>🎯 Daily Challenge</button>
          {noDaily && <p style={{ color: "#ff5555" }}>Brak daily na dziś 😢</p>}
        </div>
      )}

      {(mode === "category" || mode === "daily" || mode === "christmas") && currentSong && (
        <>
          {dailyComplete ? (
            <div style={{ marginTop: 100 }}>
              <h2>{mode === "christmas" ? "🎄 Świąteczne ukończone!" : "✅ Daily ukończone!"}</h2>
              <button onClick={() => setMode("menu")} style={{ background: "#555", color: "white", padding: "10px 16px", borderRadius: 10, border: "none", cursor: "pointer" }}>⬅ Wróć</button>
            </div>
          ) : (
           <GameView 
            title={
              mode === "daily"
                ? `🎯 Daily ${dailyIndex + 1}/${dailySongs.length} — ${currentSong.dailyCategory}`
                : mode === "christmas"
                ? `🎄 Świąteczne ${dailyIndex + 1}/${dailySongs.length}`
                : `🎵 ${CATEGORY_NAMES[category]} Mode`
            }
            onBack={() => { setMode("menu"); clearTimers(); }}
            {...{ currentSong, snippetIndex, displayedTime, LEVELS, audioRef, isPlaying, playSnippet, stopSnippet, skipToNext, giveUp, wrongAnswers, isCorrect, gameOver, userGuess, setUserGuess, handleGuess, isFullPlaying, playFullSong, stopFullSong, startNewSong: (mode === "daily" || mode === "christmas") ? nextDailySong : () => startNewSong(), stats }}
            volume={volume}
            setVolume={setVolume}
            currentTime={currentTime}
            hasPlayedCurrentLevel={hasPlayedCurrentLevel}
            fullCurrentTime={fullCurrentTime}
            setFullCurrentTime={setFullCurrentTime}
            fullDuration={fullDuration}
            setFullDuration={setFullDuration}
/>
          )}
        </>
      )}
    </div>
  );
}

function TimelineBar({ LEVELS, currentTime }) {

  const MAX_TIME = LEVELS[LEVELS.length - 1].time;
  const progress = Math.min(currentTime / MAX_TIME, 1) * 100;

  return (
    <div style={{ width: 420, margin: "18px auto 28px auto" }}>

      <div
        style={{
          position: "relative",
          height: 14,
          background: "#1e1e1e",
          borderRadius: 10,
          overflow: "hidden",
          boxShadow: "inset 0 0 6px rgba(0,0,0,0.6)"
        }}
      >

        {/* progress */}
        <div
          style={{
            width: `${progress}%`,
            height: "100%",
            background: "linear-gradient(90deg,#666,#999)",
            transition: "width 0.05s linear"
          }}
        />

        {/* markers */}
        {LEVELS.map((lvl, i) => {
          const pos = (lvl.time / MAX_TIME) * 100;

          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: `${pos}%`,
                top: 0,
                bottom: 0,
                width: 2,
                background: "#2f2f2f"
              }}
            />
          );
        })}

      </div>

    </div>
  );
}
function GameView({ title, onBack, currentSong, snippetIndex, displayedTime, LEVELS, audioRef, isPlaying, playSnippet, stopSnippet, skipToNext, giveUp, wrongAnswers, isCorrect, gameOver, userGuess, setUserGuess, handleGuess, isFullPlaying, playFullSong, stopFullSong, startNewSong, stats, volume, setVolume,currentTime,hasPlayedCurrentLevel,fullCurrentTime,setFullCurrentTime,fullDuration,setFullDuration}) {
  const seekFullSong = (time) => {
  if (!audioRef.current) return;
  audioRef.current.currentTime = time;
  setFullCurrentTime(time);
};

const formatTime = (time) => {
  const m = Math.floor(time / 60);
  const s = Math.floor(time % 60);
  return `${m}:${s.toString().padStart(2,"0")}`;
};
  return (
    <>
      <audio
  ref={audioRef}
  src={currentSong.snippet}
  onLoadedMetadata={(e) => setFullDuration(e.target.duration)}
  onTimeUpdate={(e) => {
    if (isFullPlaying) {
      setFullCurrentTime(e.target.currentTime);
    }
  }}
/>

      <button
        onClick={onBack}
        style={{
          position: "absolute",
          top: 20,
          left: 20,
          background: "#555",
          border: "none",
          color: "white",
          padding: "6px 10px",
          borderRadius: 8,
          cursor: "pointer"
        }}
      >
        ⬅ Wróć
      </button>

      <h2 style={{ marginBottom: 10, color: "#ccc" }}>{title}</h2>

      {!isCorrect && !gameOver ? (
        <>
          <h3>
            Fragment: <strong>{LEVELS[snippetIndex].label}</strong>
          </h3>
 <div style={{ marginBottom: 10 }}>
  <TimelineBar
    LEVELS={LEVELS}
    currentTime={currentTime}
  />
  <div
  style={{
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    marginTop: 10,
    fontSize: "1rem",
    fontWeight: "600",
    letterSpacing: "0.5px"
  }}
>
  <span style={{ color: "#aaa" }}>⏱</span>

  <span style={{ color: "#ffffff" }}>
    {displayedTime.toFixed(1)}
  </span>

  <span style={{ color: "#666" }}>/</span>

  <span style={{ color: "#4caf50" }}>
    {LEVELS[snippetIndex].displayTime}s
  </span>
</div>
</div>
          <div style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 35 }}>
            <button style={btnDark} onClick={isPlaying ? stopSnippet : playSnippet}>
              {isPlaying ? "⏹ Stop" : "▶️ Play"}
            </button>
            <button style={btnDark} onClick={skipToNext}>
              ⏭ Skip
            </button>
          </div>
<div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 20 }}>
  <span style={{ color: "#aaa", fontWeight: "bold" }}>🔊 Volume</span>
  <input
    type="range"
    min="0"
    max="1"
    step="0.01"
    value={volume}
    onChange={(e) => {
      const v = parseFloat(e.target.value);
      setVolume(v);
      if (audioRef.current) audioRef.current.volume = v;
    }}
    style={{
      width: 200,
      height: 8,
      borderRadius: 8,
      background: '#2b2b2b',
      accentColor: '#4caf50',
      cursor: 'pointer'
    }}
  />
  <span style={{
    color: "#4caf50",
    width: 35,           // STAŁA szerokość
    textAlign: "right",  // wyrównanie do prawej
    fontWeight: "bold"
  }}>
    {Math.round(volume * 100)}%
  </span>
</div>

          {/* JEDYNY WAŻNY WRAPPER */}
          <div style={{ width: "100%", maxWidth: 420, margin: "0 auto" }}>
            <SearchBar onSelectSong={(t, a) => setUserGuess(`${t} - ${a}`)} />

            <button
              onClick={handleGuess}
              style={{
                width: "100%",
                marginTop: 12,
                background: "#4caf50",
                color: "white",
                padding: "16px 0",
                borderRadius: 14,
                border: "none",
                fontWeight: "bold",
                fontSize: "1.2rem",
                cursor: "pointer"
              }}
            >
              Submit
            </button>
          </div>

          <div style={{ marginTop: 25 }}>
            {wrongAnswers.map((ans, i) => (
              <div
                key={i}
                style={{
                  marginTop: 8,
                  borderRadius: 8,
                  padding: "8px 15px",
                  backgroundColor: ans.artistCorrect ? "#ffd54f" : "#ef5350",
                  color: "black",
                  display: "inline-block",
                  minWidth: 250
                }}
              >
                ❌ {ans.title}
              </div>
            ))}
          </div>

          {snippetIndex === LEVELS.length - 1 && (
            <button
              onClick={giveUp}
              style={{
                background: "#ff5555",
                color: "white",
                border: "none",
                padding: "8px 15px",
                borderRadius: 8,
                marginTop: 20
              }}
            >
              Give Up
            </button>
          )}
        </>
      ) : (
        <div style={{ marginTop: 16 }}>
          {isCorrect ? (
            <h2 style={{ color: "#4caf50" }}>✅ Correct!</h2>
          ) : (
            <h2 style={{ color: "#ff5555" }}>❌ Game Over</h2>
          )}

          <p style={{ fontSize: "1.4rem", margin: "10px 0" }}>
            <strong>{currentSong.title}</strong>
          </p>
          <p style={{ fontSize: "1.1rem", color: "#aaa" }}>{currentSong.artist}</p>

          <img
            src={currentSong.cover}
            alt="cover"
            width={220}
            style={{
              borderRadius: 15,
              marginTop: 15,
              boxShadow: "0 10px 20px rgba(0,0,0,0.5)"
            }}
          />

          <GuessChart stats={stats} currentLevel={isCorrect ? LEVELS[snippetIndex].label : "fail"} />

      <div style={{ marginTop: 25 }}>

  <button
    style={{ ...btnDark, marginRight: 10 }}
    onClick={isFullPlaying ? stopFullSong : playFullSong}
  >
    {isFullPlaying ? "⏹ Stop Full" : "▶️ Play Full"}
  </button>

  {/* SEEK BAR */}
  {isFullPlaying && (
    <div style={{ width: 420, margin: "20px auto" }}>

      <div style={{
        display: "flex",
        justifyContent: "space-between",
        fontSize: 12,
        color: "#aaa"
      }}>
        <span>{formatTime(fullCurrentTime)}</span>
        <span>{formatTime(fullDuration)}</span>
      </div>

      <input
        type="range"
        min="0"
        max={fullDuration || 0}
        step="0.1"
        value={fullCurrentTime}
        onChange={(e) => seekFullSong(parseFloat(e.target.value))}
        style={{
          width: "100%",
          marginTop: 5,
          accentColor: "#4caf50",
          cursor: "pointer"
        }}
      />

      {/* 🔊 SUWAK GŁOŚNOŚCI */}
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        marginTop: 10
      }}>

        <span style={{ color: "#aaa" }}>🔊</span>

        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(e) => {
            const v = parseFloat(e.target.value);
            setVolume(v);
            if (audioRef.current) audioRef.current.volume = v;
          }}
          style={{
            width: 160,
            accentColor: "#4caf50",
            cursor: "pointer"
          }}
        />

        <span style={{
          width: 35,
          textAlign: "right",
          color: "#4caf50",
          fontWeight: "bold"
        }}>
          {Math.round(volume * 100)}%
        </span>

      </div>

    </div>
  )}

  <button
    onClick={startNewSong}
    style={{
      background: "#fff",
      color: "#000",
      padding: "12px 30px",
      borderRadius: 10,
      fontWeight: "bold",
      border: "none",
      cursor: "pointer"
    }}
  >
    Next Song →
  </button>

</div>
        </div>
      )}
    </>
  );
}

const btnDark = {
  background: "#333",
  color: "white",
  border: "none",
  padding: "10px 25px",
  borderRadius: 10,
  cursor: "pointer"
};