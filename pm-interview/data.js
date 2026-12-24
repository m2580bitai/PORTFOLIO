// [question, outline part 1, part 2, part 3]
window.PM_DATA = {
"design": [
[
"For a retail store, users are frequently complaining about long queues during checkout. What strategy would you use to improve the experience in the short term and long term?",
"Shoppers with small baskets suffer most: they wait behind full trolleys and abandon.",
"Short term: queue-busting staff with handheld scanners, express lanes, more tills at forecast peaks. Long term: self-checkout and scan-and-go in the app.",
"Median wait at peak and queue abandonment; guardrail: shrinkage."
],
[
"How would you build a product on Facebook for blood donation?",
"Patients' families need a compatible donor nearby within hours; donors only respond when the request is real and close.",
"Opt-in donor profile with blood group, hospital-verified requests, alerts to eligible donors within a radius, reminders after the safe donation gap.",
"Requests fulfilled within 24 hours; guardrail: opt-outs from too many alerts."
],
[
"How would you design a \"Google Refrigerator\"?",
"Busy families waste food because they forget what they have and when it expires.",
"Interior cameras plus receipt scan build an inventory; expiry nudges, recipe ideas from what is inside, a shared shopping list. Start with a retrofit camera before a full appliance.",
"Weekly households acting on a suggestion; guardrail: recognition accuracy and privacy complaints."
],
[
"Explain some new Alexa skillsets you would roll out and why.",
"Pick one user group, such as older adults living alone who find phone apps hard.",
"Medication routine with confirmation, a family check-in if no response, and simple appointment booking by voice. Prioritise medication because it is daily and high-stakes.",
"Weekly confirmed routines per user; guardrail: false alerts to family."
],
[
"Design an application launching in the US marketplace that enables patients to find doctors.",
"Patients cannot easily tell who is available, in network and good.",
"Search by symptom or specialty, filter by insurance and earliest slot, verified reviews, instant booking. Launch in one metro and a few specialties to build supply.",
"Completed appointments per search; guardrail: insurance mismatch and no-shows."
],
[
"Design an experience for getting book recommendations on Facebook. How would you measure success?",
"Casual readers trust friends' taste more than bestseller lists but have no simple place to ask.",
"A recommendations card built from friends' reads and groups joined, with save-to-list and \"ask friends\" actions.",
"Books saved and later marked read per active user; guardrail: feed hides and overall session quality."
],
[
"You are a new PM at Google Pay. Design a feature for paying credit card bills.",
"Card holders juggle several due dates and fear late fees.",
"Add card once, fetch bill, reminder before due date, pay full, minimum or custom amount over UPI, instant confirmation, optional autopay.",
"On-time bill payments per linked card; guardrail: payment failures and time to post at the issuer."
],
[
"What innovative new product can make park gatherings be more social, with strangers?",
"Newcomers would like to join in but fear rejection and awkwardness.",
"Opt-in activity beacons at park entrances: a QR board showing open games, picnics or walks that need people, with a host and a fixed time.",
"Strangers who attend and return within 30 days; guardrail: safety reports."
],
[
"Design a vending machine for blind people.",
"Blind users cannot read choices, find the slot or confirm the price on a flat touchscreen.",
"Tactile keypad with braille, headphone audio guidance, spoken price and confirmation, consistent collection tray, tap to pay. Co-design with blind users.",
"Unassisted purchase success rate; guardrail: transaction time for everyone else."
],
[
"How would you go about designing a skip feature for a video streaming service?",
"Binge viewers find repeated intros and recaps tedious, while first-time viewers may want them.",
"Detect intro, recap and credits; show a timely skip button with an easy undo; remember preference per show.",
"Skip usage where eligible and episodes completed; guardrail: rewinds after skip."
],
[
"As a Product Manager on Facebook Newsfeed, how would you decide whether to show an advertisement or the \"People You May Know\" widget?",
"Newer users with few friends need connections; well-connected users have less need and higher ad value.",
"Rank both by expected long-term value: ad revenue now versus retention gained from new friends. Favour the widget below a friend threshold and cap ad load. Test by friend-count cohort.",
"Long-term value per user; guardrail: retention and ad hides."
],
[
"How would you design a gardening app?",
"New plant owners kill plants because they do not know when to water or what went wrong.",
"Photo identification, a care schedule adjusted for weather and location, and diagnosis from a photo. Start with common indoor plants.",
"Plants still alive at 90 days; guardrail: wrong diagnoses."
],
[
"Design a digital payments system for rural India.",
"Rural users face weak connectivity, low digital confidence, shared phones and fear of losing money.",
"Offline or USSD-based UPI flows, voice prompts in local languages, assisted agents at kirana shops, clear audio confirmation.",
"Monthly users making three or more successful payments; guardrail: fraud loss and pending transactions."
],
[
"Design a fridge for kids.",
"Children want independence at snack time; parents want safety and healthy choices.",
"A low, kid-reachable drawer with parent-set choices, light doors that cannot trap fingers, picture labels and a lock on the main section.",
"Unassisted healthy snack picks per week; guardrail: door-open time and safety incidents."
],
[
"How would you design an ETA system for Lyft drivers?",
"Drivers plan income around trip and pickup times, so error matters more than a fast-looking number.",
"Blend live traffic, historical speeds, pickup delay and turn difficulty; show a range when uncertain; learn from actual arrival.",
"Share of trips within two minutes of ETA; guardrail: consistent under-prediction by area."
],
[
"Design Lyft for kids.",
"Parents cannot always drive children; their main fear is safety, not price.",
"Parent books for a child, specially vetted drivers, PIN at pickup, live tracking, fixed route and authorised drop-off adults. Start with scheduled school runs.",
"Repeat weekly rides per family; guardrail: any safety incident and late pickup."
],
[
"Design a driverless car pick-up service for kids.",
"A child alone with no driver raises handover, comfort and emergency worries.",
"Parent-scheduled rides, identity check at the door, two-way video, locked destination, a remote human operator and a guardian handover. Pilot with an adult attendant.",
"Completed rides without intervention; guardrail: safety events and parent anxiety score."
],
[
"Design a better way to find a roommate in a new city.",
"Movers must judge both the flat and the person quickly from far away.",
"Verified profiles, lifestyle matching on sleep, cleanliness and budget, group video chat, and a standard roommate agreement.",
"Matches that become a signed move-in; guardrail: scam reports and early break-ups."
],
[
"Design a refrigerator for the blind.",
"Blind users struggle to locate items, read expiry dates and set temperature.",
"Tactile shelf markers, fixed zones, voice inventory, barcode or camera read-out, physical controls with audio feedback.",
"Time to find an item unaided; guardrail: errors on expiry read-out."
],
[
"Design a washing machine for Google.",
"Working households forget loads, pick wrong cycles and re-wash damp clothes.",
"Sense fabric and load weight, choose the cycle, run at cheaper electricity hours, notify at the end, and hold with gentle tumbling.",
"Loads finished without a manual setting or re-wash; guardrail: fabric damage claims."
],
[
"Design a Facebook tool for the Olympics.",
"Fans miss events because of time zones and do not know lesser-known athletes.",
"A temporary hub: personalised schedule in local time, country and sport follows, clips, and groups to watch with friends.",
"Return visits per fan during the games; guardrail: spoiler complaints and rights violations."
],
[
"Build a Google product that enables people to learn new skills.",
"Early-career adults start courses but rarely finish or prove the skill.",
"Goal-based path assembled from YouTube and Search, short practice tasks, an AI tutor for doubts and a shareable project.",
"Learners completing a real project; guardrail: content quality ratings."
],
[
"Design dynamic pricing for Lyft.",
"Riders want a fair, predictable fare; drivers need a reason to move to busy zones.",
"Forecast demand and supply by zone, adjust prices within a cap, show the fare upfront, offer \"wait and save\".",
"Completed requests at an acceptable ETA; guardrail: rider churn and driver earnings variance."
],
[
"How would you go about designing a dashboard of call quality for WhatsApp?",
"The user here is internal: call engineers and PMs who need to spot and explain failures quickly.",
"Show connect rate, setup time, drop rate, jitter and user rating, sliced by country, network, device and app version, with alerts on change.",
"Time to detect and diagnose a regression; guardrail: privacy, using metadata and never call content."
],
[
"Create a smartphone for a 6-year-old.",
"A six-year-old wants play and contact with family; the parent wants safety and limits.",
"Durable body, approved contacts only, location sharing, no open browser, curated learning apps, school-time mode controlled from the parent's phone.",
"Weekly active children with parent satisfaction; guardrail: screen time."
],
[
"Google wants to venture in the large appliances industry starting with a refrigerator. As a PM in Google, how would you go about designing a Smart Refrigerator for the USA?",
"US families shop in bulk, waste food and share chores.",
"Food inventory with expiry alerts, grocery reorder through partners, family calendar on the door. Partner with an appliance maker rather than manufacture first.",
"Households using inventory weekly; guardrail: price premium, support cost and privacy."
],
[
"Design an ATM for airports.",
"Travellers are rushed, carry luggage and may need foreign currency.",
"Multi-language, multi-currency machine, pre-order cash by phone and collect with a QR, clear fee display, bag hook and wide access.",
"Transactions completed under 60 seconds; guardrail: failed withdrawals and fee complaints."
],
[
"Design a referral system for a grocery app.",
"Happy repeat shoppers will refer if the reward is immediate and useful to both sides.",
"Two-sided credit released after the friend's first delivered order, prompt after a good delivery rating, share by WhatsApp.",
"Activated referred customers and their 60-day retention; guardrail: fraud and acquisition cost against lifetime value."
],
[
"How would you redesign the carwash?",
"Car owners dislike queues, unclear packages and water waste.",
"Book a slot, plate recognition at entry, three clear packages, recycled water, and subscription for frequent washers.",
"Wait time and monthly repeat visits; guardrail: damage claims and water per wash."
],
[
"Imagine you’re a PM at Meta. How would you make users feel less guilty about using Instagram while also increasing revenue?",
"Guilt comes from passive, unplanned scrolling, not from meeting friends or learning.",
"Intent-setting at open, \"you're caught up\" breaks, more friend and learning content, and higher-quality shopping or creator subscriptions that earn without extra time.",
"Users rating time well spent, with revenue per user; guardrail: long-term retention."
],
[
"Design a cab-sharing service inside a chat application.",
"Friends planning in chat leave the conversation to compare and split cabs.",
"A shared ride card in the group: destination, join button, combined route, live ETA, automatic fare split.",
"Rides booked per group plan; guardrail: cancellations when one member drops."
],
[
"How would you design Google Maps for kids?",
"Children need confidence on familiar routes; parents need oversight.",
"Landmark-based directions, safe-route scoring, big pictures and voice, parent-approved places and arrival alerts.",
"Trips completed without parent help; guardrail: off-route incidents."
],
[
"Design a fridge for a person in a wheelchair.",
"A seated user cannot reach high shelves or stand clear of a swinging door.",
"Drawer-style compartments, pull-down shelves, low controls, sliding or powered door and knee clearance. Test with wheelchair users at home.",
"Share of items reachable unaided; guardrail: storage volume and cost."
],
[
"How would you design a new music experience for Facebook?",
"Listeners like discovering music through friends but listening is split across other apps.",
"Shared listening rooms and song reactions connected to existing streaming accounts, rather than building a new catalogue.",
"Weekly users in a shared listening session; guardrail: licensing cost."
],
[
"Design a photo app for the blind.",
"Blind users take photos to share, identify and remember, yet cannot frame or browse them.",
"Spoken framing guidance, automatic descriptions, voice notes attached to photos and search by description.",
"Photos captured and later found unaided; guardrail: wrong or insensitive descriptions."
],
[
"Design a product for teenagers to have more empathy.",
"Teens learn empathy through perspective and practice, not lectures.",
"Short interactive stories where they choose a response and see the other person's view, used in class with small peer challenges.",
"Change in a validated empathy survey over a term; guardrail: emotional distress and privacy."
],
[
"How would you design a phone for kids aged less than 5 years?",
"Under-fives need simple contact with family; parents worry about screens.",
"A screen-free device with picture buttons for approved people, voice messages, location, volume limit and washable, choke-safe body.",
"Weekly family voice exchanges; guardrail: safety compliance and battery heat."
],
[
"Design a bookshelf for kids.",
"Children choose books by cover and cannot reach high shelves; parents want tidiness.",
"Front-facing, low, wall-anchored shelves with colour zones and a rotating \"this week\" spot.",
"Books picked by the child per week; guardrail: tipping risk."
],
[
"Design a product to improve the lunch experience in XYZ company.",
"Employees lose break time in queues and find few suitable options.",
"Pre-order with pickup slots, dietary filters, a rotating menu from ratings and live crowd levels. Interview employees first because the company is unspecified.",
"Minutes from leaving desk to eating; guardrail: food waste and cost per meal."
],
[
"Design an alarm clock for the blind.",
"A blind user needs to set, confirm and stop an alarm with certainty.",
"Large tactile buttons, spoken time and alarm confirmation, vibration pad, adjustable volume, battery backup.",
"Correct alarms set without help; guardrail: missed alarms."
],
[
"Create a way to sell movie tickets on Facebook.",
"Groups decide on films in chat but booking happens elsewhere.",
"Movie page with showtimes, a poll among friends, seat selection and split payment through ticketing partners.",
"Tickets sold per movie-page visitor; guardrail: refunds and feed clutter."
],
[
"Design a loyalty program for a search engine that's competing with Google & Bing.",
"Searchers have strong habits and low switching cost but little reason to try another engine.",
"Points for real searches, redeemable for charity, storage or partner offers, plus streak-free fairness limits. Quality must match first.",
"Retained weekly searchers after 60 days; guardrail: bots and reward cost per search."
],
[
"Design an alarm clock for elderly people.",
"Older people may have weaker sight, hearing or grip and dislike complicated menus.",
"High-contrast large digits, one dial, loud low-pitched tone, light and vibration, and optional caregiver set-up.",
"Correct set-up at first attempt; guardrail: missed medicine or appointment alarms."
],
[
"Build a new product on Facebook to find apartments.",
"Renters distrust listings and want homes near people like them.",
"Verified listings in Marketplace, commute and budget filters, mutual-friend signals, tour booking and scam detection.",
"Listings leading to confirmed viewings; guardrail: fraud and discriminatory targeting."
],
[
"Google is working on a tech that allows people to travel from SF to Seattle in just 15 minutes for only $1000 per person, one way. What would you do with this tech?",
"At $1,000 each way, the first users are time-poor business travellers and urgent cargo, not commuters.",
"Compare passengers, organ or critical-parts delivery and licensing. Start with high-value cargo to prove safety, then premium passengers.",
"Contribution margin per trip; guardrail: safety record and regulatory approval."
],
[
"You are a new PM at Facebook. Design an app to help people save money.",
"Young earners want to save but bills and impulse spending win.",
"Social goals with friends, automatic small transfers through a banking partner, progress nudges, no public amounts.",
"Users who save in three straight months; guardrail: overdrafts and privacy concerns."
],
[
"Design an app for the DMV (California’s Department of Motor Vehicles).",
"Drivers fear long visits, missing papers and unclear queues.",
"Task finder, document checklist, online renewals, appointment booking and live queue position.",
"Transactions completed without a visit; guardrail: accessibility and failed submissions."
],
[
"As a product manager, how would you design a communication solution for use by astronauts on a mission to Mars landing?",
"Mars delays run from about 3 to 22 minutes one way, so live calls do not work and isolation is severe.",
"Store-and-forward voice, video and text with priority levels, offline library, crew-local real-time chat and AI triage for urgent messages.",
"Critical messages delivered and acknowledged; guardrail: bandwidth and crew wellbeing."
],
[
"Design a multi-factor authentication app for the visually challenged.",
"Codes that expire in 30 seconds and visual challenges lock out blind users.",
"Push approval with screen-reader labels, biometrics, hardware key support, spoken codes with longer time limits and accessible recovery.",
"Login success unaided; guardrail: account takeover rate."
],
[
"Design WhatsApp for children.",
"Children want to chat with friends; parents fear strangers and bullying.",
"Parent-approved contacts, no forwarding from unknown sources, simple reporting, quiet hours and age-appropriate stickers. Avoid reading private chats by default.",
"Weekly active child-family conversations; guardrail: safety reports."
],
[
"How would you create a playlist for a user after they listen to a single song (in an app like Spotify)?",
"One song gives a weak signal: the listener may want the mood, artist or era.",
"Seed from audio similarity and co-listening, mix familiar with new, then adapt quickly to skips and saves.",
"Songs played past 30 seconds per session; guardrail: early skips and repeated artists."
],
[
"How would you design a cafeteria app for employees?",
"Employees want short waits; kitchen staff want predictable demand.",
"Daily menu, pre-order, pickup slot, allergy filter, wallet payment and kitchen forecast view.",
"Share of meals pre-ordered and median wait; guardrail: waste."
],
[
"Design a product to fight climate change.",
"People care but do not know which action matters or stick to it.",
"A household app linking bills and travel, ranking the top three actions by impact and cost, and helping complete them, for example switching tariff.",
"Verified CO2 saved per household; guardrail: misleading claims."
],
[
"You're a PM at a vending machine company. Your CEO asks you to design a new line of vending machines to be placed in hotels and motels. What would you do?",
"Clarify the CEO's aim: revenue, guest service or new market. Late-arriving guests need essentials after shops close.",
"A compact machine for toiletries, chargers and healthy snacks, charge to room, remote stock alerts. Pilot in ten properties.",
"Gross margin per machine per week; guardrail: stock-outs and downtime."
],
[
"Design a touchscreen table for restaurants.",
"Diners wait to order and pay; restaurants need faster table turns without losing hospitality.",
"Menu with photos, order, call waiter, split bill, and games while waiting. Durable, easy to clean, with a paper option.",
"Table turn time and average bill; guardrail: diner satisfaction and hygiene."
],
[
"How would you improve Grammarly? Should Google acquire Grammarly?",
"Writers want help with clarity and argument, not only grammar; generative tools now compete directly.",
"Improve with voice-preserving rewrites, team style guides and explanations. On acquisition: Google already has Docs and models, so weigh talent and enterprise base against overlap, price and antitrust. I would build.",
"Accepted suggestions per active writer; guardrail: loss of author voice."
],
[
"Design an app for making someone a better cook.",
"Beginners fail on timing, technique and confidence more than recipes.",
"Skill-based path, hands-free steps with timers, ingredient swaps, photo check at key points.",
"Recipes cooked per week and skills completed; guardrail: food-safety errors."
],
[
"What feature would you add to a self-driving car to make it a more attractive purchase?",
"Buyers worry about trust and wonder what they gain beyond novelty.",
"A clear \"what the car sees and will do\" display, plus a flexible cabin mode for work or rest. Trust comes first because it unlocks use.",
"Share of miles in self-driving mode; guardrail: disengagements and motion sickness."
],
[
"Design an app for an amusement park.",
"Families waste the day in queues and walking back and forth.",
"Live wait times, virtual queue, route planner by child height, mobile food order and lost-child help.",
"Rides per visitor per day; guardrail: uneven crowding and battery drain."
],
[
"Design a healthcare application that would be useful for handling COVID-19.",
"People with symptoms need trusted next steps; health systems need less overload.",
"Symptom triage using official guidance, test and vaccine booking, isolation support, local alerts, minimal data collection.",
"Users reaching the correct care path; guardrail: triage errors and privacy."
],
[
"Design a meditation app for kids.",
"Children have short attention and need co-operation from parents at bedtime.",
"Three-to-five-minute character stories, breathing with visuals, audio-only bedtime mode and a parent routine.",
"Families completing three sessions a week; guardrail: screen use before sleep."
],
[
"Design a product to find a handyman.",
"Homeowners need a trusted person quickly at a clear price.",
"Describe the job with photos, price range, verified nearby workers, booking, escrow payment and workmanship guarantee.",
"Jobs completed per request; guardrail: disputes and off-platform leakage."
],
[
"Design a task assignment form for an app.",
"Assigners forget details; assignees receive vague work without a due date.",
"Required: title, owner, due date. Optional: priority, description, attachments. Smart defaults, assignee search, inline errors and keyboard access.",
"Forms completed under 30 seconds and tasks done without clarification; guardrail: abandonment."
],
[
"How would you improve the experience of a customer visiting your physical retail store?",
"Map the visit: find, enter, browse, try, pay, return. Observe where shoppers stall.",
"Better signage, live stock lookup, staff with mobile checkout and easy returns. Fix the biggest drop-off before adding technology.",
"Conversion of visitors to buyers; guardrail: staff time and repeat visits."
],
[
"Design a data center on the moon for Google.",
"Ask why the moon: disaster-proof backup, lunar missions or research. Low-latency Earth traffic is a poor fit at about 1.3 seconds each way.",
"Small modular archive serving lunar missions, solar plus storage, radiation shielding, robot repair and radiative cooling.",
"Durable data retrieved successfully; guardrail: launch cost per terabyte."
],
[
"The CEO of your company asks you to design a new ATM for their airport segment. What do you do?",
"Start with the CEO's goal, then travellers: rushed, foreign, tired and carrying bags.",
"Pre-order cash, currency choice, clear exchange rate, contactless login and luggage-friendly layout. Pilot arrivals and departures separately.",
"Successful withdrawals per machine per day; guardrail: uptime, fraud and fee complaints."
],
[
"Redesign a patrol station.",
"I will clarify patrol versus petrol station. For petrol: drivers want speed, safety and cleaner stops; EV drivers wait longer.",
"Separate fast fuel and EV zones, pay by plate or app, clean toilets, good food and lighting.",
"Throughput per bay and shop spend per visit; guardrail: safety incidents. If it means police patrol, use response time instead."
],
[
"You are a product manager at a start-up whose technology can detect emotions. Evaluate potential applications.",
"Judge each use by user benefit, accuracy, consent and harm if wrong.",
"Options: call-centre coaching, driver drowsiness, game testing, hiring. Start with opt-in call coaching or drowsiness; reject hiring and surveillance because the science and bias risks are serious.",
"Outcome improvement over no-emotion baseline; guardrail: error by demographic group."
],
[
"How would you design a product for improving teenage health?",
"Teen health is broad, so choose sleep, which drives mood and learning.",
"A phone wind-down agreed with friends, gentle alarms, private trends and helpful explanations, with no body-image scoring.",
"Teens gaining 30 minutes of sleep on school nights; guardrail: anxiety and data privacy."
],
[
"Design a Facebook product for organ donation.",
"People support donation but never register or tell their family.",
"Explain simply, link to the official registry by country, share the decision with family privately, prompt at life events.",
"Completed official registrations; guardrail: misinformation and pressure."
],
[
"Design a product to choose cheese.",
"Shoppers face many cheeses with unfamiliar names and no way to taste.",
"Quiz on taste, use and budget, three matches, pairing ideas, and shelf labels with the same flavour map.",
"Selections that lead to repurchase; guardrail: allergy accuracy."
],
[
"Design Lyft for delivery.",
"Small merchants and individuals need same-day local delivery without fleet cost.",
"Size and weight choice, pickup and drop instructions, photo proof, item PIN, batching along driver routes.",
"On-time completed deliveries per driver hour; guardrail: damage and rider ETA impact."
],
[
"Design a Google bicycle.",
"Commuters worry about theft, navigation, fitness and safety.",
"An e-bike or retrofit kit with Maps handlebar cues, theft tracking, crash alert and safe-route planning. Start with the kit.",
"Weekly commute rides per owner; guardrail: distraction and hardware returns."
],
[
"Design an Instagram feature to help people find a restaurant.",
"Diners already see food posts but cannot act on them.",
"Restaurant map from friends and trusted creators, filters by cuisine and distance, save to collection and booking through partners.",
"Bookings or direction taps per search; guardrail: undisclosed sponsored posts."
],
[
"Mark has asked you to build a new app for wine shopping in a grocery store. What do you do?",
"Clarify whether the goal is shopper value, store sales or commerce for Meta. Casual buyers feel lost in the wine aisle.",
"Scan the shelf, set meal and budget, receive three in-stock choices with friend ratings; age gate.",
"Purchases from recommendations; guardrail: legal compliance and stock accuracy."
],
[
"Design a blender for the visually impaired.",
"The hazards are blades, spills and unknown settings.",
"Locking jar with tactile alignment, blade that stops when lifted, raised controls, audio status and measured fill points.",
"Safe blend completed unaided; guardrail: injuries and leaks."
],
[
"Design a product for child care.",
"Working parents need trusted care for irregular hours.",
"Verified carers, availability by slot, references from local parents, in-app payment, check-in updates and backup care.",
"Repeat bookings per family; guardrail: safety incidents and cancellations."
],
[
"Design an online store to sell bicycles to 12-year-old girls.",
"The child is the rider but a parent pays; interests vary, so avoid stereotypes.",
"Size finder by height, choose by riding style and colour, safety kit bundle, wish list to share with a parent, easy size exchange.",
"Conversion and low size-related returns; guardrail: child data protection."
],
[
"As a PM at Apple, how would you reduce accidents with smartphones?",
"Accidents come from glancing at messages while driving or walking.",
"Automatic driving focus, voice replies, passenger check, crash detection and walking heads-up. Make it default with a simple override.",
"Phone interactions per driving hour; guardrail: disabled feature rate and false detection."
],
[
"Design a product to buy flight tickets.",
"Travellers fear hidden fees and wonder whether to buy now.",
"Total price including bags, flexible date grid, price alert, clear fare rules, saved traveller details and quick change support.",
"Search-to-ticket conversion; guardrail: post-booking complaints and price changes."
],
[
"Build a product to buy and sell antiques.",
"Buyers fear fakes; sellers cannot value items.",
"Photo-based price guidance, expert authentication, escrow, insured shipping and provenance record. Launch in one category such as watches.",
"Authenticated items sold within 30 days; guardrail: disputes and authentication cost."
],
[
"How would you design a bicycle renting app for tourists?",
"Tourists do not know roads, deposits or parking rules.",
"Passport-friendly sign-up, day pass, curated routes, offline map, lock and return zones, multi-language help.",
"Completed rentals per tourist and rating; guardrail: theft and accidents."
],
[
"How would you design a web search engine for children below 14 years old?",
"Under-14s ask vague questions and may see harmful or hard text.",
"Query help and voice, reading-level ranking, vetted sources, visual answers, strict ads policy and parent or teacher controls.",
"Searches ending in a useful answer; guardrail: unsafe result rate."
],
[
"How would you improve Outlook for the use case when people get overwhelmed by number of emails received after returning from a vacation?",
"Returning workers fear missing the few emails that matter.",
"A \"back from leave\" view: summary by project, decisions needed from me, threads already resolved, bulk archive with undo.",
"Time to reach a triaged inbox; guardrail: important emails missed."
],
[
"Build a product to solve the dog poop problem.",
"Dog owners forget bags or lack bins; walkers want clean paths.",
"Leash-mounted bag holder with refill, map of bins, city sensors for full bins, small neighbourhood rewards. Start with bags and bins where complaints cluster.",
"Complaints per kilometre of path; guardrail: plastic waste."
],
[
"Design a Supermarket for older people.",
"Older shoppers need reachability, rest, readable labels and human help.",
"Wide aisles, seats, large print, items between knee and eye level, calm hours, patient tills and home delivery.",
"Unassisted trip completion and repeat visits; guardrail: store sales per square metre."
],
[
"How would you prevent hate, misinformation or deepfakes on YouTube?",
"Separate three harms because each needs a different policy and detection approach.",
"Classifiers plus human review, lower ranking of borderline content, labels for altered media, trusted sources, appeals and repeat-offender penalties.",
"Views of violating content per 10,000; guardrail: wrongful removals."
],
[
"Design a library for the future.",
"Future libraries serve learners, remote workers and people without home internet.",
"Book and digital lending, maker space, bookable rooms, skills help and quiet zones, with local community input.",
"Weekly visits by distinct residents; guardrail: noise and digital exclusion."
],
[
"How would you improve Facebook Groups?",
"Members lose useful posts in noise; admins carry the workload.",
"Better topic search, digest of important posts, admin automation for spam and FAQs. Prioritise admins because healthy groups depend on them.",
"Weekly members with a meaningful interaction; guardrail: admin churn and harmful groups."
],
[
"How would you design a consumer application for a scooter sharing business?",
"Riders want a nearby charged scooter, simple pricing and legal parking.",
"Map with battery range, reserve, scan to unlock, helmet reminder, guided parking photo and fare estimate.",
"Rides per scooter per day; guardrail: injuries and bad parking."
],
[
"How would you design a car sharing platform like Uber for disabled people?",
"Disabled riders have different needs, so avoid one generic accessible option.",
"Saved access needs, vehicles with ramps, trained drivers, pickup instructions, longer free wait and companion support. Guarantee driver compensation.",
"Request completion and ETA parity with standard rides; guardrail: refusals."
],
[
"How would you go about designing a new location sharing app for Google?",
"Close family and meeting friends need temporary, trusted sharing, not constant tracking.",
"Share by event or time, precise or approximate, arrival notification, regular reminders and one-tap stop. Integrate in Maps before a new app.",
"Shares that end in a successful meet-up; guardrail: unwanted sharing reports."
],
[
"Design a product for Facebook to fight COVID-19.",
"Communities need trustworthy information and local help.",
"Verified information hub, offer or request help nearby, vaccine or test locator, and misinformation labels.",
"Help requests fulfilled and hub actions; guardrail: false information reach."
],
[
"Design Netflix for Senior Citizens (Goal: Increase engagement time).",
"Older viewers struggle with small text, too many choices and login, which suppresses viewing time.",
"Simple home with continue watching, large captions, voice search, phone support and family-managed profiles.",
"Weekly hours for users aged 60 plus; guardrail: abandonment while browsing and wrong plays."
],
[
"Design a social travel product.",
"Groups struggle to agree and one person does all the planning.",
"Shared itinerary, date and budget polls, bookings, split costs and a trip album.",
"Group trips booked; guardrail: planner effort and inactive members."
],
[
"Design a product for event gathering for Google.",
"Organisers juggle invites, venue and reminders across tools.",
"Combine Calendar, Maps and Meet: event page, date poll, guest list, travel time and shared photos.",
"Events held with at least three attendees; guardrail: invite spam."
],
[
"How would you improve Facebook Pay?",
"Users hesitate over trust, unclear use cases and limited acceptance.",
"Focus on one job such as Marketplace payment protection, with clear buyer cover, saved methods and visible status.",
"Successful repeat payers per month; guardrail: fraud and failed payments."
],
[
"How would you design an app to help people choose which cheese to buy at a grocery store?",
"The shopper is standing at the counter and needs an answer in under a minute.",
"Scan or enter occasion, taste and budget; show three in-stock cheeses, taste description and pairing.",
"Time to choose and item purchased; guardrail: out-of-stock suggestions."
],
[
"Design a product for job seekers to create resumes and find the best matching jobs easily and quickly.",
"Job seekers repeat the same details and apply to roles that do not fit.",
"Import from LinkedIn or resume, AI-assisted truthful bullet points, tailored versions, match explanation and application tracker.",
"Interviews per ten applications; guardrail: invented claims and biased matching."
],
[
"Design Uber for kids.",
"Parents want safe transport when they cannot travel with the child.",
"Guardian booking, specially screened drivers, PIN, live trip, audio-recording by consent, fixed drop contact. Begin with recurring school trips.",
"Trips repeated weekly; guardrail: safety incidents and failed handovers."
]
],
"metrics": [
[
"What metrics would you use to measure the success of the Save feature at Facebook?",
"Save helps people return to useful content later.",
"Primary: weekly users who reopen a saved item. Supporting: saves per user, share of saves revisited in 30 days.",
"Saves alone can be hoarding; watch feed engagement and time to find an item."
],
[
"How would you measure the success of Facebook Likes?",
"Likes give a lightweight way to respond and tell creators they were noticed.",
"Primary: daily users giving a like. Supporting: posts receiving a like in 24 hours, creator repeat posting.",
"Check that likes do not replace comments or encourage bait."
],
[
"What metrics would you look at as a product manager for Instagram ads?",
"Balance three sides: advertisers, users and Instagram.",
"Primary: ad revenue with healthy advertiser return on spend. Supporting: impressions, click and conversion rates, advertiser retention.",
"Ad hides, session time and ad load."
],
[
"You launched a new feature that determines whether a Facebook message was read by a recipient. What metrics would you collect? How would you know the feature was a success?",
"Read receipts reduce uncertainty for the sender.",
"Primary: conversations with a reply within 24 hours. Supporting: messages per user, response time, repeat chats.",
"Receipts may create pressure: track users delaying opens, disabling it, and compare with a control group."
],
[
"Identify one metric for Facebook Marketplace that the whole team should monitor daily.",
"Marketplace exists to complete local trades.",
"Daily: listings that receive a meaningful buyer-seller exchange, as a fast proxy for sales. Supporting: listings created, search to message rate.",
"Confirm the proxy predicts sales; watch scams and category mix."
],
[
"What is the most important metric for Google Docs and why?",
"Docs creates value when people make documents together.",
"Weekly active documents with two or more collaborators. Supporting: retained teams, comments resolved.",
"Solo writers also matter; track document load and sync reliability."
],
[
"What is the most important metric for Uber Eats? Why?",
"Uber Eats must work for eaters, restaurants and couriers.",
"Completed orders per week, because each needs all three sides. Supporting: order frequency, on-time rate, contribution per order.",
"Discounts can inflate orders; watch margin, refunds and courier earnings."
],
[
"What success metrics would you use to measure a payment gateway product?",
"A gateway exists to complete legitimate payments reliably.",
"Primary: payment success rate. Supporting: total payment volume, latency, uptime, merchant activation.",
"Split failures by issuer, method and technical versus user reason; watch fraud and chargebacks."
],
[
"What metrics would you use to track the improvement of sense of community within Facebook Groups?",
"Community means mutual participation, not member count.",
"Primary: members with repeated two-way interactions each week. Supporting: posts answered, returning contributors, belonging survey.",
"Watch admin load, harassment and dominance by a few people."
],
[
"How do you measure success of the Facebook Fundraising feature?",
"Fundraisers should move money to causes with trust.",
"Primary: funds delivered to beneficiaries. Supporting: fundraisers reaching goal, donor conversion, repeat donors.",
"Fraud, refund rate and donor fatigue."
],
[
"Around 40% of reviews in Amazon are fake. As a PM in Amazon, how will you tackle the problem? Break your answer into 3 parts — How will you identify a review is fake? What action will you take? If the number of fake reviews are decreased, what will be the impact?",
"Identify: verified purchase, reviewer network, burst timing, text similarity and seller history, checked by a labelled sample.",
"Act: remove clear fakes, limit suspicious accounts, penalise sellers, offer appeals. Primary metric: estimated share of review views that are fake.",
"Impact: better trust and lower returns, though conversion may dip first. Watch false removals of honest reviews."
],
[
"You are PM of FB Events and you saw an overnight drop in RSVPs by 10%. How would you go about determining what happened?",
"First confirm data quality, time zone and whether RSVPs are down for all events.",
"Split by platform, version, region, event type and funnel: event views, clicks, submissions. Check release, notification and seasonality.",
"If views fell, inspect distribution; if views are steady but submissions fell, inspect the RSVP flow. Roll back a linked release."
],
[
"What are the success metrics for Facebook Live at the growth phase?",
"At growth stage the aim is more people hosting and watching repeatedly.",
"Primary: weekly viewers watching a meaningful time. Supporting: new and repeat broadcasters, concurrent viewers, 28-day retention.",
"Stream failure, harmful content and notification opt-outs."
],
[
"How would you measure the success of Google Photos?",
"Photos should safely keep memories and make them easy to enjoy.",
"Primary: monthly users who back up and then view, search or share. Supporting: backup success, search success, retention.",
"Data loss, privacy issues and storage cost per user."
],
[
"You are the PM of Instagram Stories. What goal would you set and how would you measure success?",
"Goal: help people share everyday moments and stay close.",
"Primary: daily users who post or meaningfully view stories. Supporting: posters per day, replies, completion, retention.",
"Watch feed cannibalisation, ad load and creator concentration."
],
[
"What goals would you set for a Facebook Dating feature?",
"Dating succeeds when people make genuine connections, not when they swipe forever.",
"Primary: two-way conversations with sustained replies. Supporting: profile completion, matches, self-reported dates.",
"Safety reports, gender balance and privacy. Success may cause healthy churn."
],
[
"How would you evaluate the success of Instagram Stories?",
"Clarify whether the concern is users, creators or revenue; start with sharing.",
"Primary: daily story posters and viewers. Supporting: completion, replies, seven-day retention, revenue per user.",
"Compare total Instagram value against a holdout, not Stories alone."
],
[
"How would you measure the success of Gmail?",
"Gmail must deliver communication reliably and quickly.",
"Primary: weekly users who read and act on email. Supporting: retention, search success, reply time, Workspace adoption.",
"Spam reaching inbox, real mail marked spam, outages and time wasted."
],
[
"You are the PM of the Facebook timeline. How would you measure retention?",
"Retention means returning to get value, so define the action first.",
"Cohort day 1, 7 and 28 retention for users viewing or posting on a timeline. Compare new, resurrected and established groups.",
"Separate Timeline from overall Facebook retention and exclude accidental visits."
],
[
"How would you evaluate the success of Reactions in Facebook?",
"Reactions let people express more than a like with little effort.",
"Primary: share of engaged users using a non-like reaction. Supporting: reactions per post, creator response.",
"Use a holdout: check total feedback and comments rise rather than simply move from likes."
],
[
"You’re the PM for Facebook Pay. What goals would you define and what metrics would you track to measure your team’s success?",
"Goal: become a trusted way to pay within Meta products.",
"Primary: monthly users with successful repeat payments. Supporting: activation, volume, success rate, merchant acceptance.",
"Fraud, disputes, support contacts and cost per transaction."
],
[
"How would you measure the success of Uber Ride?",
"A good ride is quick, safe, fairly priced and worthwhile for the driver.",
"Primary: completed rides per week. Supporting: request completion, pickup time, repeat riders, driver earnings per hour.",
"Cancellations, safety incidents and discount dependence."
],
[
"How do you define success for Yelp reviews?",
"Reviews should help diners choose and businesses improve.",
"Primary: searches leading to a business action after viewing reviews. Supporting: fresh reviews per business, helpful votes.",
"Fake reviews, bias in who reviews and business complaints."
],
[
"Imagine you were in charge of Facebook Watch. What metric would you want to measure?",
"Watch aims for chosen video viewing, not accidental autoplay.",
"Primary: weekly viewers with meaningful watch time. Supporting: return visits, follows, completion.",
"Exclude background autoplay; watch total Facebook time and content quality."
],
[
"You are a PM for an e-commerce company. The data team lost all key metrics. What metrics will you track as PM?",
"Rebuild from the business equation: revenue = visitors x conversion x order value.",
"Restore orders, revenue, visitors, conversion, average order value, repeat rate, fulfilment and return rate, in that order.",
"Reconcile with payment and warehouse records, document definitions and set ownership and backups."
],
[
"You are the PM of Facebook Lite. What goals would you set?",
"Lite serves people with low-end phones and slow or costly data.",
"Primary: retained weekly users in target markets. Supporting: load time, crash rate, data per session, successful actions.",
"App size, battery use and movement from the main app."
],
[
"How would you measure the success of Google Calendar?",
"Calendar should help people plan time and turn up.",
"Primary: weekly users creating or responding to an event. Supporting: shared events, response rate, retention.",
"Reminder reliability, double booking and meeting overload."
],
[
"You are the PM who launched Instagram videos. What would be the goals and the success metrics?",
"Goal at launch: let people share richer moments without harming the feed.",
"Primary: weekly users creating or watching a video meaningfully. Supporting: upload success, completion, sharing, repeat creators.",
"Photo posting, load time, data use and reports."
],
[
"What metrics would you look at to evaluate LinkedIn’s success?",
"LinkedIn connects talent with economic opportunity.",
"Primary: weekly members having a valuable professional action. Supporting: hires, recruiter response, useful conversations, retention.",
"Spam messages, low-quality posts, revenue across hiring and premium."
],
[
"You are the PM in charge of Facebook Reactions. What would success look like in terms of number of non-like reactions per post at launch, and how do you come up with this? Would this number differ by reaction? Why or why not?",
"Estimate a baseline from likes, comments and emoji use, then pilot. If a post gets 20 likes, 5-10% non-like reactions gives one or two at launch.",
"Love may be common; sad and angry depend on content, so normalise by eligible post type.",
"Judge total expression against a holdout, not a universal target per reaction."
],
[
"Users have decision fatigue on Uber Eats. What success metrics would you use to check the impact?",
"Hypothesis: fewer, better choices speed up ordering.",
"Primary: sessions ending in an order. Supporting: time to first add, menus viewed, reorder rate.",
"Order rating, restaurant exposure fairness and basket value. Fast choice is not success if people regret it."
],
[
"How should you decide whether to autoplay videos on the newsfeed? What are the metrics for success?",
"Autoplay should reduce effort while respecting data, sound and attention.",
"Test muted autoplay by connection type. Primary: qualified video views and retained users.",
"Data use, scroll-aways, disable rate, accidental views counted as value and advertiser quality."
],
[
"Late deliveries lead to customer churn. What data should we look at to prove this hypothesis for a food delivery app?",
"Compare customers with late first or recent orders to similar customers served on time.",
"Data: promised and actual time, lateness buckets, repeat order in 30 days, refunds, reason codes, city and restaurant.",
"Correlation is not proof: control for distance and demand, then improve ETA in a test and measure churn."
],
[
"How would you measure the success of YouTube?",
"YouTube should satisfy viewers while sustaining creators and advertisers.",
"Primary: satisfied watch time. Supporting: daily viewers, retention, creators earning, revenue.",
"Harmful views, clickbait, survey satisfaction and creator concentration."
],
[
"How would you determine success for the Facebook profile verification checkmark?",
"Verification helps people identify the authentic account.",
"Primary: reduction in successful impersonation or user confusion. Supporting: correct identification in tests, approval time.",
"Wrong approvals, appeals and the badge being mistaken for endorsement."
],
[
"What is the most important metric for Slack and why?",
"Slack is valuable when a team actually works in it.",
"Weekly active teams exchanging messages across several members and channels. Supporting: team retention, paid conversion.",
"Message volume alone can mean noise; watch notification overload and search success."
],
[
"How would you measure the success of Uber Grocery?",
"Grocery is harder than meals because of substitutions, freshness and baskets.",
"Primary: monthly households with a repeat complete order. Supporting: fill rate, on-time rate, basket value.",
"Refunds, replacement rejection and picking cost per order."
],
[
"You are the PM of the “Share” feature on Facebook. How would you measure the success of this feature?",
"Share spreads useful content to people who care.",
"Primary: shares that lead to a meaningful recipient action. Supporting: sharers per day, re-shares, private shares.",
"Misinformation, spam and feed originality."
],
[
"How would you go about setting goals for Instagram hashtags?",
"Hashtags help discovery beyond people you follow.",
"Goal: increase satisfying discovery sessions. Metrics: hashtag visits, follows or saves after visit, reach for smaller creators.",
"Spam tags, unsafe tags and result relevance."
],
[
"How would you measure the performance and health of a Netflix Original?",
"Judge against cost and the audience the title was made for.",
"Primary: incremental retention and sign-ups attributed to the title. Supporting: completion in 28 days, unique viewers, conversation.",
"Compare viewing with cost, avoid counting two-minute starts, and allow time for niche or award value."
],
[
"You’re the PM for a new Meta product called Audio Rooms. What goals would you set for this product?",
"Clarify stage; for a new product, first prove repeated live conversation.",
"Primary: weekly listeners staying a meaningful time. Supporting: rooms hosted, speakers per room, host return rate.",
"Safety response time, empty rooms and audio failure."
],
[
"Pick a feature from a product of your choice and tell us how you will assess the success of that feature. Assume it is being launched now.",
"I would choose UPI autopay in a payments app: it should prevent missed bills with control.",
"Primary: mandates active with successful payments after 90 days. Supporting: set-up conversion, debit success.",
"Disputes, revoked mandates and support contacts. Adjust targets after a small launch."
],
[
"You are a PM for Facebook Events focused on growth. What would be your North Star metric?",
"Growth should represent events that actually happen.",
"Weekly people attending or responding to an event with real participation. Supporting: events created, invitations accepted, repeat organisers.",
"RSVPs overstate attendance; watch spam invites and low-quality events."
],
[
"Consider LinkedIn. Which are the top three metrics you would check first thing in the morning?",
"Morning checks need to reveal health quickly.",
"Daily members with a meaningful action, qualified job applications or recruiter responses, and revenue by business line.",
"Read against the same weekday; add an alert for reliability and spam."
],
[
"How would you measure improvements made to Facebook Messenger?",
"Improvement should mean easier, more reliable conversation.",
"Primary: daily users in two-way conversations. Supporting: send success, delivery latency, replies, retention.",
"Compare with a holdout; watch crashes, blocks and notification disabling."
],
[
"You are the PM for Amazon’s cart page. How would you build a dashboard to measure success?",
"The cart page moves intent to checkout.",
"Dashboard: cart views, checkout starts, orders, value, item removal, coupon errors, load time, by device and customer type.",
"Headline: cart-to-order conversion. Watch returns, margin and payment failures."
],
[
"How would you measure the success of the Netflix recommendation engine?",
"Recommendations should help members find something they enjoy quickly.",
"Primary: retained members and viewing hours from satisfying recommendations. Supporting: time to play, completion, title diversity.",
"Use holdouts; avoid rewarding autoplay or only popular titles."
],
[
"How would you set the goal for Facebook’s Crisis Response feature?",
"In a crisis the goal is speed and reassurance, not engagement.",
"Primary: affected people who mark safe or receive help quickly. Supporting: activation time, friends notified, offers matched.",
"False activation, accessibility in weak networks and misinformation."
],
[
"You are part of Reddit’s product management team. How would you measure the success of Reddit?",
"Reddit works when communities create useful discussion.",
"Primary: weekly users participating in or returning to communities. Supporting: posts with quality replies, healthy communities, retention.",
"Moderator workload, harmful content and logged-out usage."
],
[
"If you were the PM for Lyft, what dashboard would you build to track the health of the app?",
"Show rider demand, driver supply and marketplace balance together.",
"Requests, completed rides, pickup ETA, cancellation, active drivers, earnings, contribution margin, by city and hour.",
"Alerts for safety, payment and app failure; compare with the same hour last week."
],
[
"How would you measure the success of Facebook Friends feature?",
"Friends should create meaningful connections, not collect names.",
"Primary: new friendships with interaction in 28 days. Supporting: requests accepted, users reaching a healthy friend count.",
"Spam, ignored requests and unfriending."
],
[
"Set goals for Facebook notifications.",
"Notifications should bring people timely value.",
"Goal: raise valuable opens, not volume. Metrics: action after open, retained users, helpful rating.",
"Disable rate, uninstalls and notifications per user. Use a holdout to measure lift."
],
[
"Instagram is launching video calling. How would you test and measure its success?",
"Hypothesis: friends want to move easily from DM to face-to-face conversation.",
"Test in selected countries, randomising at friend-cluster level to handle network effects. Primary: weekly two-way calls.",
"Setup success, quality, abuse reports and effect on messages."
],
[
"You are the PM for Facebook/Instagram. You want to add a “Mute showing food” feature. How would you measure success?",
"The user wants control over unwanted food content.",
"Primary: opted-in users seeing fewer food posts and reporting satisfaction. Supporting: adoption, muted duration.",
"Classification errors, undo rate and engagement. Lower food reach is expected, not failure."
],
[
"You are the PM for Facebook Pages. What features would you prioritize?",
"Segment page owners: small businesses need customers; creators need reach.",
"Prioritise by reach, impact and effort: inbox and lead handling, simple insights, then post scheduling.",
"Success: weekly pages receiving a customer action; watch admin effort and spam."
],
[
"What metrics would you track if you were PM of Facebook Birthdays?",
"Birthdays should prompt people to reconnect.",
"Primary: birthday users receiving a personal message. Supporting: wishes per viewer, replies, later conversation.",
"Privacy choices, generic spam and notification fatigue."
],
[
"What do you think is the most important metric to track in Google Search and why?",
"Search should resolve a need quickly.",
"Successful search sessions: user finds an answer without quick reformulation or return. Supporting: time to result, query growth.",
"Zero-click may be good or bad, so combine behaviour with human ratings and revenue."
],
[
"How do you define the goals and metrics for Facebook Newsfeed?",
"Feed should show content people find valuable while sustaining the business.",
"Primary: daily users with meaningful interactions. Supporting: retention, session quality, posts seen, revenue.",
"Harmful content, hides and wellbeing surveys."
],
[
"What are the important metrics a PM for a luxury goods e-commerce website should look at?",
"Luxury depends on trust, service and margin more than raw traffic.",
"Primary: gross margin from repeat clients. Supporting: average order value, full-price sales, conversion, client retention.",
"Authenticity disputes, returns and discount share that weakens the brand."
],
[
"How would you change the Amazon Fresh experience and how would you measure success?",
"Shoppers worry about freshness, missing items and delivery slots.",
"Improve substitution choice, freshness guarantee and accurate slots. Primary: repeat orders with every item accepted.",
"Picking cost, waste and slot availability; test by store cluster."
],
[
"Which metrics would you track for Uber Pool during the first 6 months after product launch?",
"Pool must fill seats without making trips painful.",
"Primary: matched pooled trips. Supporting: riders per vehicle, detour time, repeat use, cost per passenger.",
"Total bookings, UberX cannibalisation, driver earnings and complaints."
],
[
"What metrics would you choose for TikTok Live?",
"Live connects creators and viewers in real time.",
"Primary: weekly viewers with meaningful watch time. Supporting: active hosts, comments, gifts, host retention.",
"Safety of minors, violation response, spending regret and stream quality."
],
[
"What metrics would you use to measure notifications at Facebook?",
"Measure the value of each notification, not opens alone.",
"Volume sent, delivery, open, downstream action, by type and user. Primary: incremental valuable sessions.",
"Mutes, uninstalls and sends per user. Keep a no-notification holdout."
],
[
"What metrics do you think are most important for evaluating the success of Facebook’s Workplace product?",
"Workplace is a team product, so judge at company level.",
"Primary: weekly active employees as a share of invited. Supporting: teams posting, cross-team replies, paid renewal.",
"IT issues, notification overload and seats paid but unused."
],
[
"What goals would you set for Instagram Reels, as an Instagram Reels product manager?",
"Reels should entertain and develop creators.",
"Primary: daily users with satisfying Reels viewing. Supporting: shares, completion, repeat creators, revenue.",
"Feed and Stories cannibalisation, recycled content and wellbeing."
],
[
"What would be the top six metrics for WhatsApp? Now pick one from the six. Tell me three things you would do to improve that metric.",
"Six: daily active users, messages per user, delivery success, retention, group activity and calls.",
"Pick delivery success: improve weak-network retry, media compression and server failover.",
"Test by country and device; watch battery, data use and duplicate messages."
],
[
"How would you find if a customer is brand agnostic or not when shopping?",
"Look for switching when comparable options are available.",
"Share of purchases by top brand per category, response to price gaps, unbranded searches and substitution acceptance.",
"Low switching could reflect lack of choice; control for price and stock. Classify by category, not by person."
],
[
"Facebook is running a test where they hide the like/comment/share bar of each Newsfeed post. What metrics do you expect to move, and how would you decide to roll out the feature?",
"Hiding the bar may cut feedback but let people focus on content.",
"Expect fewer likes and comments; examine posts viewed, creator posting, retention and satisfaction.",
"Roll out only if long-term user value rises without harming creators. Run long enough for novelty to fade."
],
[
"How would you define success for Facebook Shops?",
"Shops should turn discovery into trusted sales for small sellers.",
"Primary: completed orders from active shops. Supporting: product view to purchase, repeat buyers, seller retention.",
"Disputes, late delivery and performance against external checkout."
],
[
"How would you describe and assess how the Uber Marketplace (matching platform) is doing, for UberX?",
"A marketplace is healthy when demand and supply meet at a fair price.",
"Request-to-completion, median ETA, surge share, driver utilisation and earnings, by zone and hour.",
"City averages hide gaps; watch cancellations, safety and price volatility."
],
[
"Make an argument for offering some free storage space to Google Photos users.",
"Free storage lowers the barrier to backing up, which builds habit before asking for money.",
"Compare incremental retained users and paid conversion with storage cost. Example: 3% paying $20 a year yields $0.60 per user.",
"Set a quota where value exceeds cost; watch heavy users and trust when limits change."
],
[
"Define the metrics for YouTube search.",
"Search should help viewers quickly find a satisfying video.",
"Primary: searches followed by a satisfied watch. Supporting: click position, time to play, reformulation, zero results.",
"Clickbait, harmful results and small-creator visibility."
],
[
"Instagram recently decided to hide like counts on posts. How would you measure the success of this feature?",
"Hiding counts aims to reduce social pressure.",
"Primary: self-reported pressure alongside posting frequency. Supporting: posts per creator, likes given, retention.",
"Creator and advertiser impact, use of workarounds. Compare user-choice and forced variants."
],
[
"Facebook’s DAU is decreasing 15% per week for the last 3 weeks. How would you find out why?",
"Three weeks at -15% compounds to about 39% lower. Confirm definitions and tracking first.",
"Split new, retained and resurrected users, then region, platform and version. Check outage, release, regulation and competitor.",
"Stop the largest loss first. Rank causes by timing, segment fit and size, then verify with a rollback or test."
],
[
"Facebook is launching a money transfer feature. What would you choose as success metrics?",
"Money transfer needs trust before growth.",
"Primary: users completing repeat successful transfers. Supporting: activation, success rate, time to settle, volume.",
"Fraud loss, disputes, compliance alerts and support contacts."
],
[
"What metrics would you track to increase the content consumption of Spotify by 10x?",
"Break consumption into listeners x days active x hours per active day.",
"Track each factor, plus discovery success, playlist follows, podcast adoption and markets. Primary: total hours of satisfied listening.",
"10x is mostly new users and formats; watch royalties, passive play and churn."
],
[
"How do you measure the success of Google Search?",
"Clarify user success versus business success.",
"Primary: sessions where the need is met. Supporting: speed, reformulation, daily searchers, answer quality, ad revenue.",
"Ad clicks must not reduce result quality; check by query type."
],
[
"Set goals for Facebook Stories.",
"Stories should increase authentic daily sharing among friends.",
"Goal: growth in weekly people who post and receive a response. Metrics: posters, viewers, completion, replies.",
"Feed cannibalisation, repeat cross-posts from Instagram and load failure."
],
[
"What data points would you track to know if a Zoom meeting was successful or not?",
"Technical success and meeting success differ.",
"Technical: join success, latency, packet loss, crash. Human: attendees staying, participation, post-call rating.",
"Short meetings can be excellent; do not treat duration as success."
],
[
"What goals would you set for Facebook Jobs?",
"Jobs should help local people get hired.",
"Primary: qualified applications receiving an employer response. Supporting: active jobs, application completion, reported hires.",
"Scam posts, discrimination and stale listings."
],
[
"How do you measure the success of the Hot Home feature in Redfin?",
"Hot Home predicts homes likely to sell fast and creates useful urgency.",
"Primary: share of tagged homes sold within the promised period, with precision against untagged. Supporting: tours and offers.",
"False urgency, agent trust and bias by neighbourhood."
],
[
"What are the key metrics to capture for a streaming service product?",
"Streaming depends on acquisition, enjoyment and retention.",
"Subscribers, churn, weekly viewing hours, content completion, start failure, revenue per user and content cost.",
"Headline: retained viewing members. Watch buffering and password-sharing effects."
],
[
"You are the PM for privacy and security at Facebook. What goal would you set and how would you measure success?",
"Privacy should reduce harm and make control understandable.",
"Primary: accounts harmed per million. Supporting: two-factor adoption, detection time, privacy setting comprehension.",
"Lockouts, false positives and support burden. Few reports may simply mean poor detection."
],
[
"Suppose you’re the Chief Product Officer of Swiggy. What are the top three metrics you would track?",
"Food delivery needs repeat demand, service and economics.",
"Monthly transacting customers with order frequency, on-time complete delivery rate, contribution margin per order.",
"Split food and quick commerce; watch restaurant and rider retention."
],
[
"Imagine you are the head of Product at Airbnb. What top 2–3 metrics would you monitor?",
"Airbnb balances guests and hosts.",
"Nights booked, successful stays without a serious issue, and active host retention.",
"Track cancellations and trust; nights alone can hide poor experience or excess incentives."
],
[
"How would you test LinkedIn’s “People you may know” when you don’t have any data to base decisions on?",
"Without data, begin with clear rules and small research.",
"Use shared employer, school or contacts; test concept with interviews and a manual list; launch a simple baseline and random A/B test.",
"Primary: accepted invitations leading to interaction. Watch ignored invites and privacy concerns."
],
[
"Facebook is changing the composer UI to a “+” button at the bottom. How would you test if this is a good idea?",
"Hypothesis: the new location makes posting easier to reach.",
"Usability test, then A/B by user. Primary: users completing a post. Supporting: composer opens, time to post, format mix.",
"Navigation confusion, novelty, accessibility and feed use. Run through several weekly cycles."
],
[
"How do you measure the success of Airbnb Online Experiences?",
"Experiences should be enjoyable for guests and worthwhile for hosts.",
"Primary: completed bookings rated highly. Supporting: conversion, repeat guests, host earnings, fill rate.",
"Refunds, no-shows and technical failures."
],
[
"Facebook wants to split its News Feed into two. What metrics would you look at to validate this decision?",
"Two feeds must improve choice enough to justify complexity.",
"Primary: overall retention and meaningful interactions. Supporting: use of each feed, switches, content seen, revenue.",
"Confusion, creator reach and default bias. Compare total experience against one feed."
],
[
"As PM for Instagram Stories, you’re considering increasing the story expiration time. What metrics would you use to decide?",
"Longer expiry may add views but weaken urgency and daily habit.",
"Posts per creator, unique views after 24 hours, daily openers, replies and completion.",
"Decide on total sharing and retention, not extra late views. Test 24 versus 48 hours and offer choice."
],
[
"How do you measure the success of Instacart?",
"Instacart succeeds when households receive the right groceries on time.",
"Primary: monthly customers with a repeat complete order. Supporting: fill rate, basket size, shopper earnings, on-time rate.",
"Refunds, substitutions, contribution margin and retailer retention."
],
[
"You launched a new Facebook feature with 20% engagement. How will you know if overall Facebook engagement increased, decreased, or stayed the same?",
"Twenty per cent engagement says nothing about incrementality.",
"Keep a randomised holdout. Compare total sessions, retained users and time across all Facebook, not only the feature.",
"Check cannibalisation, novelty and network spillover before claiming lift."
],
[
"If you were to build Facebook Events from scratch, how would you measure success?",
"Prove first that people organise and attend real events.",
"Primary: attended events per organiser. Supporting: created events, invites accepted, attendance check, repeat organising.",
"Spam, no-shows and organiser effort. Growth metrics come after repeat use."
],
[
"How would you measure the success of Google Hangouts?",
"Hangouts should let people hold reliable group conversations.",
"Primary: weekly users in successful multi-person sessions. Supporting: join success, call quality, repeat groups.",
"Drop rate, confusion with Meet or Chat and abuse. State which historical product is meant."
],
[
"How would you assess the opportunity for showing a “You may also like” block alongside the ads block on Google Shopping?",
"The block must add shopper value without simply moving ad clicks.",
"Size: eligible searches x views x click x conversion x revenue. Test placement and relevance.",
"Primary: total incremental revenue and purchases. Watch ad revenue, page speed and trust."
],
[
"How would you measure the success of Zoom?",
"Zoom must make meetings easy and dependable.",
"Primary: weekly hosts running successful meetings. Supporting: join rate, quality score, paid retention, expansion.",
"Security incidents, support contacts and fatigue."
],
[
"Pick your favorite product and, as PM, define the daily dashboard you’d use to run the business.",
"I would choose Google Maps, whose job is confident arrival.",
"Daily: navigations completed, ETA accuracy, search success, active users, route errors, crashes, revenue.",
"Slice by city and mode; show trend, target, owner and alert, not only totals."
],
[
"An Instagram A/B test shows +10% Stories usage but −10% overall usage. What metrics would you request to make the trade-off decision?",
"Clarify overall usage: time, sessions or users? A loss of 10% overall usually outweighs a small surface gain.",
"Request posts seen, creator activity, messages, retention, revenue and segments, plus test validity and duration.",
"Do not ship by default. Look for harmed segments, change placement and retest."
],
[
"As PM for Facebook News Feed, you aim to increase posts seen per day. Which metrics would be affected, and what data would you expect?",
"Posts seen may rise through quality or through shorter attention per post.",
"Expect more scroll depth and ad impressions, possibly less dwell and fewer comments. Data: supply, ranking, load speed.",
"Make retention and meaningful interactions guardrails; avoid winning through filler."
],
[
"Imagine you are PM of Uber’s search map. How would you calculate its success?",
"Search map success is finding the right pickup and seeing a trustworthy option.",
"Primary: map sessions leading to a completed request. Supporting: pickup correction, time to confirm, ETA error.",
"Wrong pickup, contact with driver and map latency; split by dense and airport areas."
]
],
"problem": [
[
"A metric for a video streaming service dropped by 80%. What do you do?",
"Clarify which metric, since when, and whether logging changed. An 80% fall suggests an outage or tracking failure before user behaviour.",
"Split by region, device, version, content and playback step; check releases, CDN, login and payments.",
"Declare an incident, roll back the likely change, communicate, then confirm recovery and add an alert."
],
[
"Your new feature boosts Amazon Search by 10% but adds 2 seconds to load time. What do you do?",
"Clarify whether +10% means searches, conversion or revenue, and who gets the delay. Two seconds is large.",
"The lift may hide lost long-term use, slow-device harm or fewer browse steps.",
"Do not roll out fully. Optimise or load asynchronously, retest, and ship only if long-term revenue and retention win."
],
[
"Drivers are dropping out of a city on Lyft. How do you figure out what's going on?",
"Define dropping out: fewer hours, inactive or left the platform? Compare by driver tenure and area.",
"Lower earnings, high fuel cost, competitor bonus, long pickups, rule change or app fault.",
"Compare earnings per hour, interview drivers who left, fix the largest cause in one zone and measure hours restored."
],
[
"There is a 15% drop in Instagram app open rate. You are the PM — what could have happened?",
"Check the definition of open rate, tracking, date and whether it is global.",
"External: holiday, outage, competitor. Internal: notification fall, app version crash, login issue or changed ranking.",
"If notifications fell, repair delivery; if one version broke, roll back; then track recovery by segment."
],
[
"You launched a new signup flow: profile info ↑8% but 7-day retention ↓2%. What do you do?",
"Check significance and whether 2% is relative or points. Profile completion is an input; retention is closer to value.",
"New steps may slow the first useful moment or attract lower-intent users.",
"Do not ship as is. Move extra fields after the first value moment and retest activation and day-7 retention."
],
[
"Data shows more Uber airport drop-offs than pick-ups. Why, and what would you change in product?",
"Check it holds across airports and times. Drop-off is planned from home; pickup competes with taxis, trains and family.",
"Pickup zones are confusing, queues long, fares surge and arrivals lack internet.",
"Improve terminal directions, reserved pickup, PIN queue and flight-linked booking. Measure pickup conversion and wait time."
],
[
"New patients are not showing up for their first telehealth appointment. How do you solve this?",
"Segment no-shows by age, referral source, wait days and technology access.",
"They forgot, could not log in, did not understand the value, had cost concerns or felt better.",
"Same-day reminders, test-call link, one-tap join, SMS fallback and easy rescheduling. Test on attended first visits."
],
[
"You notice a spike in user-uploaded videos on your platform in June. What’s the cause? How do you test it?",
"Check whether users, videos per user or duplicate uploads rose, and compare last June.",
"Summer holidays, a trend, new creator tool, campaign, spam or logging change.",
"Slice by region and school calendar, category and version; use a holdout for the feature. Scale storage and moderation if real."
],
[
"You are the PM of Instagram. MAU constant, DAU declined. What do you do?",
"Same MAU with lower DAU means people come less often: stickiness fell.",
"Weaker notifications, less relevant feed, fewer friend posts, competitor or seasonal effect.",
"Compare days active by cohort, find the lost entry point, restore it and test stronger daily value."
],
[
"Weekly active users (WAU) for iPhone app dropped. What happened?",
"Check iPhone-only versus all platforms, and app versus mobile web.",
"iOS release bug, App Store issue, permission change, notification failure, tracking consent or seasonality.",
"Split by iOS and app version, reproduce, hotfix or roll back, and watch active users by version."
],
[
"How would you reduce cancellations for Uber?",
"Separate rider and driver cancellations, before and after match.",
"Long pickup, wrong location, price surprise, destination or payment preference, driver delay.",
"Improve ETA accuracy, upfront trip details, pickup pin and fair fees. Measure completed requests without forcing bad trips."
],
[
"What are your solutions to reduce car cancellation rate on Uber’s waiting page?",
"Focus on the waiting page: when do people cancel and what changed on screen?",
"ETA grows, driver not moving, unclear pickup, cheaper option or changed plan.",
"Show honest progress, reason for delay, rematch at a threshold and easy location edit. Test cancellation and rider satisfaction."
],
[
"New users signing up for Facebook are not returning after 30 days. How do you identify the problem?",
"Look at cohorts from sign-up to first friend, first content and return.",
"No friends, irrelevant feed, fake accounts, poor notifications or a quality change in acquisition.",
"Compare retained and lost users, improve friend discovery early, then test day-7 and day-30 retention."
],
[
"Facebook Stories engagement ↑ but Newsfeed engagement ↓. What do you do?",
"Ask what happened to total use, sharing and revenue. It could be healthy substitution.",
"Placement, format preference, creator shift, notifications or lower feed quality.",
"If total value rises, support the shift and improve Story monetisation. If it falls, rebalance entry points and test."
],
[
"Imagine you are a PM at Amazon. How would you reduce product return rates?",
"Segment returns by category, seller, reason and customer. Fashion, damaged goods and fraud need different fixes.",
"Wrong size, misleading images, quality, late delivery, packing or misuse.",
"Start with the largest avoidable cause: better size guidance, seller standards or packaging. Track return rate and net sales."
],
[
"There has been a 15% drop in usage of Facebook Groups. How would you fix it?",
"Define usage and confirm the period. Separate viewing, posting and admin activity.",
"Feed distribution, notification change, spam, seasonal topic decline or admin exit.",
"Recover the affected step: restore distribution or give admins moderation help. Measure weekly meaningful participation."
],
[
"Daily active users on Instagram have dropped by 20%. What steps do you follow to identify the root cause?",
"Confirm data, scope and shape of the fall: sudden or gradual.",
"Internal: release, login, crash, ranking. External: outage, ban, holiday, competitor. Split region, OS, version and user tenure.",
"Test the hypothesis that matches timing and segment, fix or roll back, then record recovery and prevention."
],
[
"There are ~1 million inactive Netflix users. What would you do?",
"Clarify inactive but paying, or cancelled? The approach and ethics differ.",
"Finished a favourite show, cannot choose, technical issue, budget or other services.",
"Segment by past taste, notify about relevant new titles, offer pause or cheaper plan. Measure retained viewing, not one open."
],
[
"Facebook Messenger usage is down. Figure out why and what you would do.",
"Clarify messages, users or sessions, and compare markets.",
"Delivery problem, app split, contact loss, competitor, notification change or fewer friends active.",
"Check send and delivery first, then conversation starts and replies. Fix the broken step and measure two-way chats."
],
[
"You are a PM at a hyperlocal grocery delivery startup. High returns on rice orders — what are your hypotheses, and how do you solve this?",
"Measure return reason, brand, pack, store and delivery conditions against other staples.",
"Wrong variety, broken grains, insects, underweight bags, poor photo or wrong picking.",
"Hold suspect batches, audit supplier, show variety and age clearly, scan while picking and refund fast."
],
[
"You walk into the office and find that Google Cloud subscriptions have dropped by 20%. What do you do?",
"Clarify new subscriptions, active accounts or revenue; check billing and date effects.",
"Pricing change, outage, lost large customer, failed payment, sales pipeline or competitor.",
"Separate new, churned and contracted accounts, call key customers and fix by cause. Protect renewals immediately."
],
[
"You are a PM for LinkedIn Trust Team. Senior influencers complain about spam connection requests and threaten to leave. What do you do?",
"Quantify spam for senior accounts and speak to a few affected people.",
"Automated accounts, weak request limits, sales outreach or exposed profiles.",
"Short term: stronger filters and manual support. Next: sender reputation, note requirement and controls. Measure spam per recipient and wrongful blocks."
],
[
"How would you increase customer lifetime value (CLV) for Swiggy?",
"Break value into order frequency, margin per order and customer lifetime.",
"Low frequency, high delivery cost, poor reliability or narrow use.",
"Improve reliability for new users, membership for frequent users and relevant cross-sell. Judge contribution after discounts."
],
[
"You are the new PM for a crypto exchange. Set a product roadmap and define core metrics for the first 18 months.",
"Define target users, countries and legal limits first.",
"Months 0-6: licences, custody, KYC, simple buying. 7-12: deposits, alerts, tax reports. 13-18: advanced trading or staking where allowed.",
"Track funded active users, successful trades, liquidity, retention, fraud loss, uptime and compliance."
],
[
"Google Maps daily active users dropped 10%. What do you do?",
"Check whether all actions fell or only opens, and compare weekdays and holidays.",
"App release, location permission, default app change, travel season or data outage.",
"Slice by OS, country and task; reproduce the failed route, roll back if needed and monitor navigation completions."
],
[
"Order cancellations increased by 15%. How do you diagnose the root cause?",
"Ask cancelled by whom, at which step and what order type.",
"Stock-out, late dispatch, payment problem, price change or duplicate order.",
"Build a reason-by-stage table, find the segment driving most of the rise, fix it first and track completed orders."
],
[
"Walmart’s order return rate is increasing. What would you look into to isolate the problem?",
"Compute returns by units and value, matched to purchase month to avoid lag.",
"Category mix, seller quality, size, damage, policy abuse or online growth.",
"Compare rate changes within category against mix changes; fix the largest avoidable cause and track net sales."
],
[
"If Uber Eats orders are down, how will you track the root cause?",
"Use the order equation: users x sessions x conversion.",
"Demand: weather or competitor. Supply: closed restaurants or courier shortage. Product: search, price or payment.",
"Map the funnel by city and hour, locate the first broken step and test the matching fix."
],
[
"Wrong order deliveries increased by 30% for a fashion e-commerce company. How would you identify the root cause and fix it?",
"Verify whether wrong item, size, colour or customer, and whether reporting changed.",
"Label mismatch, warehouse layout, new staff, product code duplicate or courier mix-up.",
"Trace a sample from pick to delivery, add scan checks at the failing site and re-ship quickly. Track errors per 1,000 orders."
],
[
"There is an 8% drop in Google Search usage. What would you do?",
"Check query definition, bots, geography and default search agreements.",
"Browser change, outage, seasonality, app or AI substitutes, or people getting answers faster.",
"Split new and existing users, query types and devices; restore broken access or improve weak query groups."
],
[
"Creation of Facebook user groups is down 20%. What do you do?",
"Define creation as started or completed, and compare with group visits.",
"Hidden entry point, stricter checks, form error, less promotion or fewer spam groups.",
"Examine each step by version. If spam controls caused it, measure active healthy groups before reversing."
],
[
"There is a 50% drop in Uber rides per day. Diagnose the problem.",
"Treat 50% as an incident. Check all cities, app, payment and data feeds.",
"Outage, strike, regulation, severe weather, matching or map failure.",
"Coordinate response, use the fallback or rollback, communicate to riders and drivers, then measure completed trips."
],
[
"You are a PM at Uber or Ola. You need to upsell Uber Go to Uber Auto customers. What product changes would you make?",
"Learn why Auto users choose Auto: price, traffic, short distance or trust.",
"Offer Go when weather, luggage, distance or group size makes it useful and the price gap is small.",
"Show price, ETA and benefit, with a first-trip trial. Measure incremental margin and repeat Go use, not forced switching."
],
[
"Large numbers of drivers are dropping out of a particular city. Why might this be?",
"Compare driver earnings, active hours and time since joining with similar cities.",
"Low demand, long unpaid pickup, incentives removed, high costs, police checks or better rival pay.",
"Interview leavers, simulate net earnings and pilot targeted changes. Measure retained active drivers and rider ETA."
],
[
"Facebook Ads dropped by 20%. Mark Zuckerberg calls you — what do you do?",
"First clarify impressions, advertisers or revenue. Give a calm initial update with known facts.",
"Delivery bug, auction pricing, policy change, large advertiser exit or measurement loss.",
"Split price x volume, assign incident owners, protect advertisers and set a time for the next update."
],
[
"Google Search revenue has gone down. Figure out why.",
"Revenue = queries x ad coverage x click rate x cost per click.",
"Fewer commercial queries, lower ad relevance, advertiser budget, currency or product layout.",
"Identify the changed factor by country and category, then fix or test it with search satisfaction as a guardrail."
],
[
"Paytm transactions dropped by 50% last week. What could be the reasons?",
"Check volume, value and whether the week had unusual activity earlier.",
"Bank or UPI failure, regulatory action, app release, merchant outage, holiday or trust news.",
"Separate attempts from success. If success fell, fix bank routes; if attempts fell, study access and trust."
],
[
"Spotify installs increased by 25%. What are at least four possible reasons?",
"Confirm unique installs rather than reinstalls and compare paid versus organic.",
"1. Campaign or bundle. 2. New market or cheaper plan. 3. Popular release. 4. Competitor outage. Also possible: fraud.",
"Compare source and country, then check activation and retained listeners before celebrating."
],
[
"Suppose you are a PM at Zomato. Office colleagues order from multiple restaurants, causing staggered deliveries and poor experience. How would you solve this?",
"Colleagues want to eat together while choosing different restaurants.",
"Separate preparation and riders create different arrivals.",
"Group cart with one target time, staggered kitchen start, one rider for nearby restaurants and shared tracking. Pilot in office clusters; measure gap between first and last delivery."
],
[
"A Facebook survey shows satisfaction is 30% lower for users with added login security features vs. those without. Why might this be? Comment on survey design.",
"Do not assume the features caused dissatisfaction: the groups may differ.",
"Hacked users may opt in; extra steps may annoy; security prompts may increase worry.",
"Check sampling, response rate, neutral wording and prior satisfaction. Randomise prompt design or compare before and after enrolment."
],
[
"Utilization dropped 45% on app XYZ in Italy for August. Why, and what’s your fix plan?",
"Define utilisation. August is a major Italian holiday month, so compare with previous years.",
"Fewer workdays, travel, app bug, local competitor or changed base.",
"If seasonal, adjust forecast and offer travel use. If worse than expected, fix the affected segment."
],
[
"Users on Amazon’s site dropped 10%. What are possible reasons and fixes?",
"Confirm unique visitors and whether app traffic replaced web traffic.",
"SEO loss, campaign cut, site speed, outage, seasonality or rival event.",
"Split channel and landing page, repair the changed source, then track visits and orders together."
],
[
"Instagram: Stories engagement is up, but feed post engagement is down. What do you do?",
"Look at the total: time, posts, messages and revenue.",
"Users may prefer casual sharing, or navigation may favour Stories.",
"Identify whether creators or viewers moved. Test a balanced layout and feed improvements; accept the shift if overall value rises."
],
[
"20% of Slack extension users uninstalled in one day. What are your assumptions and root-cause steps?",
"Treat it as an incident: confirm uninstalls and browser or platform scope.",
"Bad update, removed permission, security warning, store policy or admin action.",
"Stop rollout, reproduce, publish guidance and restore a stable version. Contact affected admins and track reinstalls."
],
[
"Food-delivery app shows a downward trend in orders fulfilled. How would you find the root cause?",
"Map placed, accepted, prepared, picked and delivered.",
"Restaurant rejection, no courier, long preparation, address or payment failure.",
"Split the first falling step by zone and hour, fix capacity or systems, and measure delivered orders per placed order."
],
[
"How do you convert offline retail customers to omnichannel/online transactors?",
"Segment by why they prefer stores: touch, trust, advice or immediate need.",
"Online account feels risky or offers no added value.",
"Start with store-linked benefits: digital receipt, stock check, click-and-collect and easy store returns. Measure repeat cross-channel customers."
],
[
"You’re on Internal Audit. What KPIs would you set to measure compliance and risk appetite?",
"Clarify industry, regulations and the board's stated risk appetite.",
"Useful KPIs: critical controls tested, overdue findings, repeat issues, losses against limit and policy exceptions.",
"Set green, amber and red limits with owners; escalate breaches. Do not reward teams for hiding incidents."
],
[
"Customers tweet that your waitlist feature shows wrong wait times. How do you investigate?",
"Collect venue, time, party size, promised and actual wait.",
"Stale queue data, wrong table-turn estimate, staff not updating or time-zone issue.",
"Show a range or pause estimates at affected venues, correct the inputs and backtest. Track error and customer walkaways."
],
[
"B2B payment card usage on e-commerce suddenly dropped in April. Analyze and propose solutions.",
"Verify whether April marks fiscal-year reset, card renewal or a policy change.",
"New limits, lost merchant support, authentication failure, budget freeze or invoice shift.",
"Split attempts and success by issuer and merchant; repair approvals or adjust controls. Track active cards and authorised spend."
],
[
"Friend requests are down 10%. Diagnose.",
"Separate requests sent, seen and accepted.",
"Fewer new users, weaker suggestions, spam controls, contact permission or hidden button.",
"Compare eligible users and suggestions viewed. Repair the affected step and measure friendships with later interaction."
],
[
"70% of shoppers view the returns policy before shopping. What do you do?",
"Interpret first: many views may show healthy research, not a problem.",
"Fear about fit, unclear policy, expensive return or low product trust.",
"Compare conversion of viewers, show a short policy near the buy button and improve product detail. Test sales and return rate."
],
[
"How would you address homelessness in downtown San Francisco?",
"Define the outcome: people stably housed, not removed from view.",
"High housing cost, health needs, loss of income and fragmented services.",
"Work with residents and agencies: permanent housing, support, prevention and one intake path. Track housing retained at 12 months and returns."
],
[
"Facebook group creation has dropped. Why?",
"Confirm if fewer attempts or failed creation.",
"Entry point change, eligibility rule, bug, reduced promotion or natural saturation.",
"Walk the funnel and speak to prospective admins. Fix access if broken; otherwise judge active groups rather than raw count."
],
[
"Apple Card customers are missing payments, causing account issues and complaint spikes. Why, and what happens to accounts?",
"Segment missed payments by due date, autopay, hardship and app activity.",
"Forgotten due date, confusing minimum, bank failure or financial stress.",
"Improve reminders, autopay and hardship plans. Missed payments may bring interest, reporting and account limits under the terms, so explain them plainly."
],
[
"Messenger DAU dropped significantly. How do you find the root cause?",
"Check definition, tracking, date and region.",
"Send failure, login, app version, notification loss, competitor or fewer Facebook visits.",
"Compare entry, chat open, send and reply rates. Resolve the first abnormal step, validate and add a monitor."
],
[
"Facebook Page creation fell 10%; you fixed it, but WAU then fell 5%. What next?",
"The fix may be unrelated or may have reduced quality elsewhere. Check timing and whose WAU fell.",
"Spam pages, changed navigation, moved traffic, new bug or normal seasonality.",
"Review the release with a holdout, roll back if causal and track healthy active pages plus WAU."
],
[
"Medium’s % active users suddenly dropped 35% after 3 weeks of fluctuation. How do you diagnose and restore?",
"The noisy three weeks may mean the denominator or tracking changed. Check absolute active users and total users.",
"Inactive sign-ups, search traffic, paywall, email fault or low writer supply.",
"Repair data first, segment readers and writers, then restore the affected source and rebuild weekly habit."
],
[
"A grocery brand isn’t selling; inventory is nearing expiry. List reasons and solutions.",
"Act on expiry first: count units by date and location.",
"Low awareness, wrong price, poor shelf place, weak repeat taste or over-ordering.",
"Discount, bundle, move or donate safe stock; stop reorders. Test taste and positioning before another batch."
],
[
"Disney+ “Recommended for you” sees a sudden 10% drop in average minutes viewed. What do you do?",
"Check impressions, click rate, starts and minutes separately.",
"Recommendation model, content expiry, UI placement, autoplay or playback issue.",
"Compare model versions and segments; roll back if causal. Track satisfied viewing, not only the row's minutes."
],
[
"Amazon MAU has risen for 6 months, but average sales per user keeps falling. Why?",
"MAU rising can dilute the average even when total sales grow.",
"Newer low-spending users, app browsing, lower prices, market mix or fewer orders by existing users.",
"Compare sales by cohort. If only mix, improve first purchase; if old cohorts fell, investigate frequency and basket."
],
[
"Flipkart’s revenue metrics recently dropped. What’s the reason?",
"Clarify gross sales, commission or ads. Revenue combines orders, value and take rate.",
"Lower traffic, weak conversion, category mix, discounts, returns or seller exit.",
"Decompose the change by category and city, prioritise the largest rupee loss and test the fix."
],
[
"YouTube revenue suddenly dropped 10%. Why?",
"Use views x monetised share x ads per view x price per ad.",
"Advertiser budget, viewer mix, Shorts shift, ad failure, blockers or policy.",
"Find the factor and geography. Repair ad serving or adjust format while protecting watch satisfaction."
],
[
"You launched a pilot. Now there’s a competing priority: a new feature request vs. a bug fix. How do you decide?",
"Ask severity: does the bug block safety, payment, data or pilot learning?",
"A severe bug wins. Otherwise compare users affected, value, urgency, effort and reversibility.",
"Fix the blocker, use a simple workaround for minor cases, and explain the trade-off and next date to stakeholders."
],
[
"Rider experience with airport rides is worsening. What do you do?",
"Define worse: wait, price, finding driver or cancellation.",
"Terminal changes, crowded pickup, incorrect maps, driver queue or surge.",
"Compare airports, observe the trip and improve signage, pickup zones, batching and flight-aware supply. Track pickup time and rating."
],
[
"Returns in Flipkart’s mobile category have been rising steadily for 3 months. What’s your approach?",
"Use order-month cohorts and split by brand, seller, price and reason.",
"Defects, wrong expectations, exchange offer abuse, transit damage or a problem model.",
"Pause a faulty listing, inspect returns, improve content or packing and work with the brand. Track avoidable returns."
],
[
"Housing.com mobile leads conversion dropped 3% in 2 weeks. How do you analyze?",
"Clarify 3% relative or points, and lead quality.",
"Traffic mix, slow page, form or OTP issue, fewer listings or higher prices.",
"Compare visit, listing view, contact click and OTP success on mobile. Fix the changed step and test qualified leads."
],
[
"As PM for Facebook Live, usage is down 20%. How do you find the root cause?",
"Separate broadcasters from viewers and planned from spontaneous live sessions.",
"Notification change, camera or stream fault, creator incentives, policy or seasonality.",
"Check start success and viewers per stream. Fix quality or notify followers; measure meaningful watch time."
],
[
"How would you approach adding an e-commerce “Shop” feature to a subscription product?",
"Start with why subscribers would buy and which goods fit the service.",
"Risks: weak demand, broken trust, inventory and distraction from core value.",
"Test with a small partner catalogue and member benefit. Measure contribution margin and subscription retention before building logistics."
],
[
"Messenger DAU dropped 10%. Why?",
"Validate the number and compare Messenger with the main app.",
"Technical: login, send or notification. Behavioural: competitor, season, social graph decline.",
"Segment and follow the chat funnel. Fix the first causal failure and prove recovery with two-way conversations."
],
[
"During the pandemic, with contracts already signed, how do you deliver projects?",
"Review safety, contract dates, scope and team capacity with the client.",
"Risks are illness, access limits, supply delays and unclear remote work.",
"Reprioritise critical outcomes, remote delivery, frequent demos and change notes. Track milestones, risks and team wellbeing."
],
[
"If you had unlimited resources to fix one world problem, what would it be? Who’s your team, and what’s your success metric?",
"I would choose access to basic healthcare for people without a nearby clinic.",
"Team: local health workers, clinicians, community leaders, operations, data and policy.",
"Fund local clinics, transport and tele-support. Success: preventable deaths fall and the service remains locally run."
],
[
"You’re PM for Facebook Likes. Acceptance dropped 5%. What do you do?",
"Clarify what acceptance means: likes given, or posts receiving likes?",
"Less feed reach, content quality, button issue, reactions replacing likes or tracking.",
"Normalise likes per view, split version and content, repair faults or improve relevance. Watch total feedback."
],
[
"What would you do if your web traffic dropped by 100% suddenly?",
"A 100% fall is probably a complete outage or broken analytics.",
"DNS, certificate, hosting, deployment, domain expiry, network block or missing tag.",
"Test from outside, compare server logs, start incident response, restore the last good state and post status."
],
[
"Airbnb sees more mobile web than native app usage. Why, and what product changes would you make?",
"Mobile web is easy to reach from search; travel is infrequent, so installation has low value.",
"SEO, shared links, device storage and first-time guests drive it.",
"Keep excellent web booking; promote the app after booking for trip details and messages. Measure bookings, not forced installs."
],
[
"Facebook’s new feed algorithm led to a 20% drop in session duration. What do you do?",
"Shorter time may mean faster value or a worse feed. Check satisfaction and return visits.",
"Poor relevance, less video, creator loss, loading speed or repeated posts.",
"Pause expansion. Compare with holdout and tune or roll back if retention and meaningful interactions fall."
],
[
"How would you increase the average Uber driver rating in your area from 4.5?",
"Verify rating bias and low-rating reasons in the area.",
"Late pickup, driving, cleanliness, navigation, price frustration or passenger bias.",
"Improve the main controllable reason through feedback, vehicle support and pickup help. Do not inflate ratings; track repeat rides."
],
[
"Uber’s ride rating is 20% below industry standard. How do you fix it?",
"Check that the industry scale and sampling are comparable.",
"Pickup delay, safety, vehicle quality, fare surprise or poor support.",
"Prioritise reasons by frequency and rating loss, pilot fixes in a weak city, then compare ratings and completed rides."
],
[
"Pick your favorite product. What one missing feature would make life simpler?",
"I would pick WhatsApp: people lose important actions inside long chats.",
"A private \"to do from this message\" reminder with date and optional shared owner.",
"It fits an existing habit. Test completed reminders and retention; avoid cluttering chat or exposing private data."
],
[
"How would you pack and ship exactly 1 lb of apples?",
"Clarify whether exactly one pound is legally net weight and whether apples can be cut.",
"Whole apples vary, so combine different sizes by calibrated scale.",
"Use a cushioned ventilated box, label net weight, insulate if needed and ship quickly. Test accuracy and bruising."
],
[
"Lyft ride cancellations spiked this week. Why could this be?",
"Separate riders and drivers and compare this week with event and weather data.",
"Bad ETA, app release, surge, fuel protest, airport disruption or penalty change.",
"Find the city and stage responsible, correct ETA or supply and track completed rides per request."
],
[
"At a food delivery firm, lunch conversion is 2% vs. 10% at breakfast/dinner. How would you solve this?",
"Lunch users are often at work, with limited time, budget and group choices.",
"Delivery is too late, prices high, menus unsuitable or office access difficult.",
"Offer fast lunch combos, scheduled drops and office groups. Test conversion and on-time delivery, not discounts alone."
],
[
"How would you increase Swiggy’s revenue 4x?",
"Revenue = customers x frequency x basket x take rate, plus ads and fees. 4x cannot come from fees alone.",
"Expand quick commerce, frequency through membership, new-city reach and restaurant advertising.",
"Example: 1.6x customers x 1.5x frequency x 1.2x basket x 1.4x monetisation is about 4x. Protect margin and trust."
],
[
"How would you regain lost Amazon sellers without increasing budget?",
"Without new budget, target valuable sellers with fixable reasons.",
"Fees, unfair suspension, returns, low sales, difficult tools or cash delay.",
"Reallocate support to top reasons, simplify relisting and use personal outreach. Measure sellers active at 90 days and contribution."
],
[
"How would you triage a 10% drop in rider cancellations?",
"A drop in cancellations is usually good, so confirm it is not caused by fewer requests or broken buttons.",
"Better ETA, stricter fee, less demand or logging fault.",
"Compare cancellations per matched request and completed rides. Keep a true improvement; correct any trap that prevents valid cancellation."
],
[
"As PM for Facebook Friends, friending dropped 5% in a week. Why?",
"Check requests, acceptance and active users against recent weeks.",
"Suggestion ranking, contact upload, new-user fall, spam enforcement or holiday.",
"Find whether supply, sending or acceptance fell. Fix that cause and watch friendships with interaction."
],
[
"As Amazon seller PM, how would you reactivate churned sellers with budget constraints?",
"Prioritise churned sellers by past margin, reason and chance of return.",
"They may lack demand, support, stock, cash or trust.",
"Use automated relisting, issue-specific help and performance insight. Test low-cost messages against control and track retained sellers."
],
[
"Identify 3–5 issues in a collaborative group lending & savings platform.",
"Clarify country and whether members borrow from each other or a partner.",
"Issues: default pressure, uneven contribution, unclear ownership, fraud, privacy and licensing.",
"Start with transparent ledger, agreed rules, KYC, grievance process and regulated partner. Track repayment and member trust."
],
[
"Users stopped signing up due to an issue in the sign-up flow. What would you do?",
"Reproduce the issue and size lost sign-ups by device and step.",
"Validation, OTP, third-party login, consent or server fault.",
"Offer a working alternative, roll back, fix and invite affected users where consent allows. Confirm completion and activation recover."
],
[
"As a new e-commerce player, a customer requests a return past expiration. What would you do?",
"Check law, product condition, delay reason and customer history.",
"The policy may have been unclear or the item defective.",
"Offer repair, exchange or store credit where fair; do not deny legal rights. Record the reason and improve policy if repeated."
],
[
"Zoom integrates AI notes, and meetings decrease. What would you do?",
"Meetings may fall because notes remove unnecessary meetings, which can be a success.",
"Alternatively, privacy worries, errors or team changes may reduce use.",
"Survey hosts, compare enabled teams and track decisions completed, retained paid teams and note accuracy before changing it."
],
[
"Facebook Marketplace sales are up, but Local Ads revenue is down. Why?",
"Correlation may be seasonal; compare advertisers and sellers active in both.",
"Free listings may replace ads, inventory may move or buyers may show stronger intent elsewhere.",
"Estimate total revenue after costs, separate ad needs and test paid promotion inside Marketplace."
],
[
"Canva paid subscribers in India are declining. What’s wrong?",
"Separate cancelled, downgraded and failed-renewal users.",
"Price in rupees, student income, UPI renewal, free AI tools or limited local templates.",
"Fix payment failures first, test flexible plans and regional content, then measure net revenue and paid retention."
],
[
"Amazon DAU in India dropped 20%. Find the root cause.",
"Confirm India-only, date, active definition and app versus web.",
"Festival comparison, network or app issue, campaign cut, competitor sale or policy event.",
"Split city, language, acquisition and device; repair the first changed step and track active shoppers and orders."
],
[
"Your product caused a global outage. How would you handle it?",
"Safety and service first: declare severity, assign one leader and stop further changes.",
"Restore from a known safe version; publish clear updates at fixed intervals.",
"After recovery, compensate where due, hold a blameless review and track prevention actions to completion."
],
[
"Your defective product caused illness in children. How would you handle it?",
"Stop use and sales immediately, support families and notify regulators and medical experts.",
"Trace batches and affected customers; preserve evidence and avoid minimising harm.",
"Issue recall and remedies, investigate independently and relaunch only after safety is proven. Success is zero further harm, not sales."
],
[
"As eBay PM, checkout conversion is low. What would you do?",
"Define checkout start to payment success, by buyer type and device.",
"Shipping cost, login, trust, unsupported payment, slow page or item sold.",
"Show total cost earlier, guest checkout, saved address and fallback payments. Test completed orders and disputes."
],
[
"YouTube recommended video engagement dropped. What metrics would you track?",
"Check recommendation impressions, relevance, video quality and total watch.",
"Track click rate, start, completion, dislikes, session satisfaction, creator diversity and latency.",
"Segment model version and surface; roll back a bad model or improve weak topics, while watching retention."
],
[
"At ChatGPT, thumbs-down feedback on responses is rising. How would you identify the cause and fix it?",
"Separate more feedback submitted from a higher dissatisfied rate.",
"Model change, latency, wrong facts, refusals, tone, tool failure or harder prompts.",
"Sample with privacy controls, classify failures, compare on a fixed evaluation set and roll back or improve. Measure resolved tasks."
],
[
"Avg. comments per story on a news platform increased from 2 → 3 in 2 days. What are your hypotheses?",
"From two to three is a 50% rise; check medians because one viral story can drive it.",
"Breaking news, notification, bot activity, UI change, controversial topic or fewer published stories.",
"Split story, user and source; review quality. Keep useful discussion, block spam and track unique commenters."
],
[
"Engagement in Microsoft OneDrive dropped. How would you investigate?",
"Clarify files opened, edits, uploads or active users.",
"Sync failure, default save setting, Teams integration, licence change, season or competitor.",
"Compare consumer and enterprise, client version and workflow. Fix the broken task and measure successful file actions."
]
],
"estimation": [
[
"Calculate the number of queries answered by Google per second.",
"Searches per day / seconds per day",
"4.5B users x 3 searches = 13.5B a day. 13.5B / 86,400 seconds.",
"About 156,000 per second on average; plan for roughly 300,000 at a 2x peak."
],
[
"How many dentists are there in New York?",
"Dental visits needed / visits one dentist can do",
"NYC 8.3M people x 60% visiting x 1.5 visits = 7.5M visits. One dentist: 8 a day x 220 days = 1,760.",
"About 4,250 dentists in New York City. Ask first whether city or state is meant."
],
[
"How do you decide how many cash registers you need for a new Walmart store?",
"Peak baskets per hour x service time / utilisation",
"5,000 baskets a day x 12% in the peak hour = 600. At 4 minutes each, a till serves 15 an hour.",
"40 tills at full use, about 47 at 85% use. Mix perhaps 12 staffed and 35 self-service."
],
[
"Estimate the number of Uber rides.",
"Monthly users x trips per user / days",
"170M monthly users x 6 trips = 1.02B a month, or 34M a day including delivery. Assume 60% are rides.",
"About 20M rides a day worldwide. State whether delivery is included."
],
[
"Estimate the number of bicycles required to start a bike-sharing operation in a big city.",
"Daily trips / trips per bike, plus spare",
"City of 5M, 2M inside the service area x 5% regular users x 0.3 trips a day = 30,000 trips. Each bike does 5.",
"6,000 bikes, about 7,000 with 15% spare for repair and rebalancing."
],
[
"Estimate the number of Tesla Model 3s in California.",
"Vehicles x EV share x Tesla share x Model 3 share",
"30M vehicles x 5% electric = 1.5M; x 55% Tesla = 825,000; x 40% Model 3.",
"About 330,000 Model 3s."
],
[
"How many elevators should an average office building have?",
"Peak arrivals in 5 minutes / people moved per lift",
"10 floors, 1,000 workers. 12% arrive in the peak 5 minutes = 120. A car takes 12 people every 2.5 minutes = 24.",
"5 passenger lifts, plus 1 for goods and backup = 6."
],
[
"How much storage space is required to host all the images of Google Street View?",
"Road km x panoramas per km x file size x copies",
"16M km x 100 panoramas = 1.6B. At 10 MB each = 16 PB. Two historical versions x three copies.",
"About 100 PB in total, or 16 PB for one current copy."
],
[
"How many passengers are in planes in the air at any given time in the U.S.A.?",
"Flights x duration / 24 x passengers",
"25,000 commercial flights a day x 2.2 hours / 24 = 2,300 airborne. x 110 passengers.",
"About 250,000 on average, and 400,000 or more at midday peak."
],
[
"How much revenue did Gmail make from ads in the USA last year?",
"Users x ad views x price per thousand",
"130M US users x 50% seeing ads x 2 views x 250 days = 32.5B views. At $10 per 1,000.",
"About $325M a year. This excludes Workspace subscriptions."
],
[
"Estimate the number of planes that are in the air in an hour.",
"Flights a day x (duration + window) / 24",
"100,000 commercial flights worldwide, 2.5 hours each. At one instant: 100,000 x 2.5 / 24. In any one-hour window add 1 hour.",
"About 10,400 at one instant, or 14,600 that fly at some point during the hour."
],
[
"How would you estimate the total number of cars right now on Highway 101 between San Francisco and Mountain View?",
"Lane-miles x cars per mile",
"35 miles x 8 lanes in total = 280 lane-miles. Moderate traffic: 35 cars per lane-mile; rush hour: 60.",
"About 10,000 now, or 17,000 in rush hour. Ask the time of day."
],
[
"Estimate the number of WhatsApp chats occurring in India.",
"Daily users x chats / 2 people per chat",
"500M users x 80% daily = 400M. Each is active in 8 chats; most have two people, so divide by 2.",
"About 1.6B active chats a day."
],
[
"Estimate the total number of videos on YouTube.",
"Uploads a year x years",
"2005-2020: 1M a day x 15 years = 5.5B. Since 2021, with Shorts: 8M a day x 5 years = 14.6B.",
"About 20B videos; a range of 10-20B is reasonable after deletions."
],
[
"What is the market size of toilet paper in the US?",
"People x rolls x price, plus commercial",
"340M people x 50 rolls a year x $0.65 = $11B. Add 20% for offices, hotels and schools.",
"About $13B a year."
],
[
"How would you estimate Google AdSense revenue?",
"Users x ad views x price per thousand x Google's share",
"3B users x 30 partner-site ads a day x 365 = 33 trillion views. At $1 per 1,000 = $33B. Google keeps about 32%.",
"About $33B gross and $10B kept by Google."
],
[
"How much storage is required to store all of the images on Google Maps?",
"Satellite + Street View, x copies",
"Land 150M sq km x 4M pixels x 0.3 bytes = 180 TB; x 1.33 zoom levels x 10 versions = 2.4 PB. Street View = 16 PB.",
"(2.4 + 16) x 3 copies = about 55 PB."
],
[
"You run a grocery delivery service that delivers within 24 hours. How many trucks would you need to operate it?",
"Orders / drops per truck, plus spare",
"10,000 orders a day. A truck does 6 drops an hour x 8 hours = 48. 10,000 / 48 = 208.",
"About 240 trucks with 15% spare. The 24-hour promise lets you batch by area."
],
[
"Estimate the number of passengers arriving at San Francisco International Airport each day.",
"Arriving flights x passengers",
"540 arrivals a day x 130 passengers. Check: 52M yearly passengers / 2 / 365 = 71,000.",
"About 70,000 arriving passengers a day."
],
[
"A company launched a new drug that eliminates the need for sleep. How would you price this drug?",
"Value to user x share captured",
"Eight extra hours valued at a cautious $4 net each = $32 a day. Capture 15-30% of value.",
"Launch at $5-$10 a day, with medical tiers and access pricing. Test safety, willingness to pay and regulation before price."
],
[
"Estimate the number of orders delivered by Swiggy per hour in India.",
"Users x orders / days / active hours",
"18M monthly customers x 4 orders = 72M a month, or 2.4M a day. Spread over 15 active hours.",
"About 160,000 an hour on average, near 400,000 at a 2.5x dinner peak."
],
[
"Estimate the number of Facebook users in India.",
"Internet users x adoption",
"900M internet users x 45% using Facebook monthly.",
"About 400M monthly users, before adjusting for duplicate accounts."
],
[
"How many balls does it take to fill a 16×16 ft room?",
"Room volume / space per ball",
"16 x 16 ft with a 9 ft ceiling = 2,304 cubic ft = 3.98M cubic inches. A tennis ball is 9.2; at 64% packing it uses 14.4.",
"About 276,000 tennis balls. State the ball type and empty room."
],
[
"What is the market for driverless cars in 2020?",
"Define the product, then vehicles x adoption x price",
"Fully driverless sales in 2020 were close to zero. For driver assistance: 17M US cars x 10% x $3,000.",
"About $5B for assisted driving; only pilots for fully driverless."
],
[
"Estimate when you will get a Tesla Model 3 if you make a reservation today.",
"Orders ahead / weekly production",
"As a launch-queue exercise: 400,000 ahead / 5,000 cars a week = 80 weeks.",
"About 18 months under a queue. Today the car is sold from stock, so weeks is realistic; use current production data."
],
[
"Estimate the market size for Google Fi.",
"Lines x target share x annual price",
"330M US lines. Reachable travellers and light users: 5% = 16M. Reaching 20% = 3.3M x $40 x 12.",
"Full market $158B; realistic Fi revenue about $1.6B a year."
],
[
"How many Pixel phones were sold by Google worldwide in the last 12 months?",
"Phones sold x available markets x share",
"1.2B phones a year x 40% in Pixel countries = 480M x 2.5% share.",
"About 12M Pixels in 12 months."
],
[
"How many airports are in the US and in the world?",
"Regions x commercial airports each",
"US: 50 states x 10 = 500 commercial. World: 195 countries x 20 = 3,900. Small fields add many more.",
"About 500 US and 4,000 world commercial airports; roughly 40,000 including all airfields."
],
[
"Estimate the total storage capacity for all videos on YouTube.",
"Videos x minutes x size x copies",
"20B videos x 4 minutes = 80B minutes. All resolutions together: 50 MB a minute = 4 EB. x 3 copies.",
"About 12 EB."
],
[
"How would you estimate how many people are watching YouTube in India right now?",
"Daily viewing hours / 24 x evening peak",
"500M monthly viewers x 60% daily = 300M x 1 hour = 300M hours / 24.",
"About 12.5M on average, and about 30M at an evening peak."
],
[
"Estimate the memory needed for Nest cameras for the fiscal year 2020.",
"Subscribers x retained days x data a day",
"5M cameras, 60% paid = 3M. Events: 1 GB x 10 days = 30 PB. 20% record nonstop: 600,000 x 10.8 GB x 10 = 65 PB.",
"About 95 PB live, before copies."
],
[
"Estimate the daily bandwidth consumed by YouTube globally.",
"Hours watched x data per hour",
"1B hours a day x 1 GB an hour.",
"About 1 EB a day, equal to an average of 93 terabits per second."
],
[
"How would you increase the revenue of Microsoft PowerPoint?",
"Revenue = paid users x price x retention",
"PowerPoint is mostly bought within Microsoft 365. Example: 50M reachable Copilot prospects x 2% x $10 x 12.",
"About $120M extra. Prioritise AI deck creation for business, team templates and education upgrades; watch bundle cannibalisation."
],
[
"How much storage space do you need for Google Maps?",
"Imagery + maps + place photos, x copies",
"Satellite 2.4 PB, Street View 16 PB, place photos 10B x 3 MB = 30 PB. Vector data is comparatively tiny.",
"48.4 PB x 3 copies = about 145 PB."
],
[
"How many queries per second does Gmail get?",
"Daily users x actions / 86,400",
"1.8B accounts x 50% daily = 900M. Each makes 30 opens, syncs, searches and sends = 27B.",
"About 312,000 requests a second, or 600,000 and above at peak."
],
[
"How much money is spent in the USA per year on gas?",
"Vehicles x miles / efficiency x price",
"280M vehicles x 12,000 miles / 25 mpg = 480 gallons each. At $3.30 = $1,584.",
"About $440B a year. Confirm that gas means petrol."
],
[
"How many pianists are there in New York City?",
"Population x share who play",
"8.3M x 2% play regularly = 166,000. Professionals: about 0.05% of people.",
"About 165,000 players and 4,000 professionals. Define pianist first."
],
[
"Estimate AWS’s total annual revenue.",
"Customer groups x average bill",
"2,000 giants x $20M = $40B; 50,000 mid-size x $1M = $50B; 5M small x $5,000 = $25B.",
"About $115B a year."
],
[
"How would you estimate the number of new users Amazon gets in a day?",
"Net growth + replaced churn, / 365",
"300M active customers x 5% growth = 15M. Replace 10% inactive = 30M.",
"45M / 365 = about 123,000 a day."
],
[
"Estimate the number of tube lights used in a big city (population 10 million).",
"Homes x lights + workplaces x lights",
"10M people / 4 = 2.5M homes x 2 = 5M. 4M workers x 1 shared equivalent = 4M.",
"About 9M lights; reduce for LED bulbs."
],
[
"How would you estimate the bandwidth of Gmail for a community on Mars?",
"People x emails x size / seconds",
"1,000 residents x 100 emails x 75 KB = 7.5 GB a day.",
"0.7 Mbps on average and 3.5 Mbps at peak. The real limit is a 3-22 minute one-way delay, so store and forward locally."
],
[
"How many apps are in the Apple App Store or Google Play Store?",
"Developers x live apps each",
"About 1M active developers per store x 2 live apps.",
"About 2M apps in each store."
],
[
"Estimate the market size of Prime Video.",
"Households x streaming share x price",
"1.4B broadband homes x 60% x $8 x 12 = $81B world streaming. Prime: 200M members x $120 x 25% assigned to video.",
"Total market about $81B; Prime Video about $6B before advertising."
],
[
"How much time do people spend waiting at traffic signals in the U.S. while in their vehicles?",
"Drivers x driving time x share stopped",
"240M drivers x 60 minutes a day x 10% at signals = 6 minutes each.",
"24M hours a day, or about 8.8B hours a year."
],
[
"Estimate how many trains operate in the NYC subway.",
"Services x round trip / headway",
"25 services. A 120-minute round trip with a train every 6 minutes needs 20 trains each.",
"About 500 trains at peak, plus spares."
],
[
"Estimate the cost of storing Google Photos content.",
"Photos x size x monthly storage cost",
"4 trillion items x 2 MB = 8 EB. At an internal $0.005 per GB a month = $40M.",
"About $480M a year, before staff, processing and network."
],
[
"How would you estimate the number of mobile phones sold by Xiaomi in a day?",
"World phones a year x share / 365",
"1.2B phones x 14% = 168M a year.",
"About 460,000 a day; festival days will be higher."
],
[
"You created a new product to replace the mobile phone. How would you determine how many units to manufacture?",
"Annual phone sales x addressable x early adopters",
"1.2B x 20% premium buyers x 1% early adoption = 2.4M in year one.",
"Make about 500,000 first, then scale from pre-orders, returns and factory lead time."
],
[
"How many mobile phones are there in the world?",
"People with phones x devices each",
"8.2B people x 70% = 5.7B owners x 1.25 devices.",
"About 7.2B phones. SIM connections would be higher."
],
[
"Estimate the total number of millennials who own homes in the U.S.",
"Millennials x ownership rate",
"72M millennials x 50% living as owners = 36M. Couples share, so divide by about 1.6 for homes.",
"About 36M people or 22M homes."
],
[
"How many kindergarten teachers are there in the U.S.?",
"Children / class size",
"3.6M kindergarten-age children x 90% enrolled = 3.24M / 22 per teacher.",
"About 147,000 teachers. Half-day double classes would lower it."
],
[
"How much would it cost to set up citywide Wi-Fi in New York?",
"Area / access-point coverage x cost",
"780 sq km / 0.0177 sq km (75 m radius) = 44,000 points x $3,000 = $132M. Add 50% for backbone.",
"About $200M to build and $35M a year to run."
],
[
"YouTube Premium (formerly YouTube Red) has 1.5% of the initial YouTube user base sign up. What is the lifetime revenue from those users?",
"Subscribers x price x lifetime",
"Assume a 1B base x 1.5% = 15M. $10 a month x 20 months (5% monthly churn).",
"$3B gross; about $1.35B after paying 55% to creators."
],
[
"How much revenue does Airbnb generate annually in India?",
"Listings x nights x price x fee",
"100,000 listings x 90 nights x Rs 3,000 = Rs 2,700 crore. Airbnb keeps about 14%.",
"About Rs 380 crore a year, or $45M."
],
[
"Estimate the number of drones necessary to complete all Amazon deliveries in NYC.",
"Packages / drone trips a day, plus spare",
"1M packages a day. A drone flies 12 hours x 1.5 trips = 18. 1M / 18 = 55,600.",
"About 67,000 with 20% spare. In reality weight and airspace remove many deliveries."
],
[
"How many iPhones and Android phones are there in the world? (Assume everyone has only one phone.)",
"Population x ownership x smartphone share x split",
"8.2B x 70% = 5.7B owners x 85% smart = 4.9B. Android 72%, iPhone 27%.",
"About 3.5B Android phones and 1.3B iPhones."
],
[
"How many pizzas would you need to circle the Earth at the equator?",
"Circumference / pizza diameter",
"40,075 km = 40,075,000 m. A 12-inch pizza is 0.305 m.",
"About 131M pizzas side by side."
],
[
"How many drones would be needed to deliver all of FedEx’s packages in the U.S.?",
"Packages / trips per drone, plus spare",
"14M packages a day / 20 trips each = 700,000 drones.",
"About 840,000 with 20% spare. Heavy parcels would still need vans."
],
[
"How much revenue does your favorite restaurant make each year?",
"Seats x turns x occupancy x bill x days",
"60 seats x 2.5 turns x 70% x Rs 600 = Rs 63,000 a day x 350.",
"About Rs 2.2 crore a year; check with a busy and quiet day."
],
[
"Estimate the number of YouTube users.",
"Online population x access x adoption",
"8.2B x 67% online = 5.5B. Less 1.1B in China = 4.4B x 60%.",
"About 2.6B monthly users."
],
[
"How many calories are in a typical grocery-store item?",
"Pack weight x energy density",
"A 500 g average pack x 2.5 kcal a gram.",
"About 1,250 kcal. Averages mislead: lettuce may have 50 and oil 8,000."
],
[
"Estimate the number of Groups on Facebook.",
"Group users x memberships / members per group",
"1.8B people using groups x 5 memberships = 9B / 120 average members.",
"About 75M groups, many inactive."
],
[
"Estimate the number of hotels in NYC.",
"Visitors x nights / guests per room / occupancy / rooms per hotel",
"60M visitors x 50% in hotels x 2.2 nights / 1.8 guests = 37M room-nights. / 365 / 82% = 122,000 rooms / 180.",
"About 680 hotels."
],
[
"How would you estimate the space required for Google Photos?",
"Users x items x size x copies",
"1.5B users x 2,500 items x 2.5 MB = 9.4 EB. Use 1.5x for efficient backup coding.",
"About 14 EB."
],
[
"Estimate the bandwidth (bits/s) of a 747 crossing the Atlantic filled with CDs.",
"Data carried / flight time",
"110 tonnes / 16 g a disc = 6.9M discs x 700 MB = 4.8 PB. A 7-hour flight is 25,200 seconds.",
"About 1.5 terabits per second. The discs also fit by volume; latency is seven hours."
],
[
"How many reviews are left on Amazon on a given Monday?",
"Items delivered x review rate x day effect",
"25M packages a day x 1.5 items = 37M x 1.5% reviewed.",
"About 560,000 on an average Monday. Adjust up if weekend use drives reviews."
],
[
"If you launch YouTube TV in San Francisco, how much bandwidth is required?",
"Homes x adoption x concurrency x streams x bitrate",
"360,000 homes x 10% = 36,000 x 50% at peak x 1.3 streams x 8 Mbps.",
"About 187 Gbps at peak; provision near 280 Gbps with 50% headroom."
],
[
"As an Amazon delivery PM, estimate how many face masks to stock in UK stores during COVID-19 lockdown.",
"People x masks x share x stock weeks",
"67M x 70% x 2 disposable masks a week = 94M. Amazon share 10% = 9.4M x 2 weeks. Add 30% safety.",
"About 24M masks. Refresh weekly with policy, case and supplier data."
],
[
"How many drivers does Uber have in a medium-sized U.S. city?",
"Weekly trips / trips per driver",
"1M people x 5% riding weekly x 2 trips = 100,000. An average driver does 40 a week.",
"About 2,500 active each week and 5,000 registered."
],
[
"Estimate the number of actual COVID-19 positive people in India today.",
"Daily confirmed x infectious days x undercount",
"Scenario: 40,000 confirmed a day x 14 days = 560,000 x 20 undercount.",
"About 11M in that scenario. For today use recent testing positivity and wastewater data; do not reuse old case counts."
],
[
"Estimate the weight of a 747 airplane.",
"Empty weight + fuel + people and cargo",
"180 tonnes empty + 170 tonnes fuel + 400 people x 100 kg = 40 tonnes.",
"About 390 tonnes near take-off, or 180 tonnes empty."
],
[
"Tesla claims zero maintenance will make auto garages obsolete—estimate U.S. jobs impacted in 5 and 10 years.",
"Technicians x EV fleet share x work reduction",
"900,000 US technicians. EV share: 8% in 5 years, 20% in 10. EVs need about 40% less repair, not zero.",
"About 29,000 jobs in 5 years and 72,000 in 10; tyres, brakes and body repairs remain."
],
[
"How many videos can you watch with 2 GB of data?",
"Data / data per hour x video length",
"480p uses about 0.5 GB an hour, so 2 GB = 4 hours. At 4 minutes each.",
"About 60 videos in 480p, or around 18 in high definition."
],
[
"How much time is spent per day waiting for a human in automated systems in the U.S.?",
"Adults x calls x wait / 30",
"260M adults x 2 calls a month x 8 minutes = 4.2B minutes / 30 days.",
"About 139M minutes, or 2.3M hours, a day."
],
[
"Estimate the market size of an online flight-insurance business in the U.S.",
"Bookings x online x attach rate x premium",
"300M bookings x 60% online x 10% buying x $25.",
"$450M in premium, or $135M revenue at 30% commission."
],
[
"How much money does India lose due to traffic congestion?",
"Commuters x time x value, plus fuel",
"60M urban commuters x 1 hour x Rs 100 x 300 days = Rs 1.8 lakh crore. Fuel adds about Rs 18,000 crore.",
"About Rs 2 lakh crore a year."
],
[
"A biotech launches cell-based blood that reduces donation needs—how would you price it?",
"Current full cost + value of safety and availability",
"A donated unit costs a hospital roughly $200-$250 and more after testing and handling.",
"Start at $300-$400 for rare types and emergencies, then reduce with scale. Price needs clinical proof and fair access."
],
[
"What is the market size of toilet paper in Canada?",
"People x rolls x price, plus commercial",
"41M people x 50 rolls x C$0.75 = C$1.54B. Add 20% commercial.",
"About C$1.8B a year."
],
[
"Given G Suite revenue is $7B, how many G Suite users are there?",
"Revenue / annual price per user",
"$7B / ($8 x 12 = $96).",
"About 73M paid seats. Free education and consumer users are additional."
],
[
"Estimate the annual budget Facebook needs to maintain Facebook Photos.",
"Photos x size x copies x storage cost, plus people",
"1.5 trillion photos x 1 MB x 2 copies = 3 EB. At $0.01 per GB a month = $360M a year.",
"About $500M or more with network and staff."
],
[
"Estimate the total tolls collected in one day across all toll plazas in a country.",
"Plazas x vehicles x average toll",
"India: 1,000 plazas x 15,000 vehicles x Rs 120.",
"About Rs 180 crore a day."
],
[
"Google entering language learning: estimate the TAM for people who want to learn a new language.",
"Learners x online x paying x annual spend",
"1.5B learners x 60% online = 900M x 10% paying x $50.",
"About $4.5B for digital subscriptions; offline classes make the wider market much larger."
],
[
"Estimate monthly active users for Dropbox.",
"Registered x active rate",
"700M registered x 12%. Check: about 18M paying users would be one in five active.",
"About 85M monthly active users."
],
[
"Pan-India 24-hour grocery delivery: estimate how many 1-ton trucks are needed.",
"Orders / drops per truck, plus spare",
"40M urban homes x 2% ordering a day = 800,000 orders. A truck makes 40 drops; at 10 kg each it is only 400 kg full.",
"20,000 trucks, or 23,000 with 15% spare. Drops, not weight, are the limit."
],
[
"Estimate airport waiting time; propose a moonshot to reduce it.",
"Add each stage",
"Check-in 15 + security 20 + passport 10 + safety buffer and gate 60 = 105 minutes.",
"About 1 hour 45 minutes. Moonshot: verified identity from home, walk-through screening and a guaranteed arrival slot."
],
[
"Estimate daily WhatsApp messages in India.",
"Daily users x messages",
"500M users x 80% daily = 400M x 50 messages.",
"About 20B a day. Clarify whether group messages count once or per recipient."
],
[
"How many restaurants are in New York City?",
"Meals out / meals per restaurant",
"8.3M residents + 1M visitors = 9.3M x 0.6 meals out = 5.6M / 220 meals each.",
"About 25,000 restaurants."
],
[
"How many windows are in New York City?",
"Homes x windows + offices",
"8.3M / 2.5 = 3.3M homes x 5 = 17M. 4.5M workers sharing one window per 1.5 people = 3M. Add 2M shops and public buildings.",
"About 22M windows."
],
[
"Estimate the number of EV charging stations in the U.S.",
"EVs / vehicles per port / ports per station",
"6M EVs / 25 per public port = 240,000 ports / 3 per station.",
"About 80,000 public stations. Home chargers are separate."
],
[
"Estimate daily passengers passing through security at an airport of your choice.",
"Annual passengers / 365 x departing x local",
"Delhi: 75M a year / 365 = 205,000 x 50% departing = 103,000. Remove 20% who connect.",
"About 80,000 through security a day."
],
[
"How many articles does the average American read per month?",
"Share reading x articles x days",
"60% read news x 3 articles a day = 1.8 average x 30.",
"About 54 opened articles a month; fully read would be nearer 15."
],
[
"How many webcams were sold in the U.S. in 2020?",
"Homes needing one x buying rate + business",
"130M homes x 40% need video x 15% bought = 8M. 50M remote workers x 10% bought = 5M.",
"About 13M webcams."
],
[
"Estimate how many videos are uploaded to YouTube per day.",
"Active creators x uploads a day",
"2.6B users x 3% uploading = 80M x 0.25 a day.",
"About 20M a day, including Shorts."
],
[
"Estimate Airbnb’s annual U.S. revenue.",
"Listings x nights x price x fee",
"1.6M active listings x 110 nights x $220 = $38.7B x 13% fee.",
"About $5B a year."
],
[
"How much revenue could Google earn from driverless cars?",
"Miles x robotaxi share x price x Google's share",
"3.2 trillion US miles x 5% = 160B x $1 a mile = $160B. Google captures 25%.",
"About $40B a year at maturity."
],
[
"If Amazon raises Prime’s price, estimate incremental revenue (or loss).",
"Extra fees - lost fees - lost shopping margin",
"180M members, price $139 up by $20, 4% leave. Stayers: 172.8M x $20 = $3.46B. Lost fees: 7.2M x $139 = $1.0B. Lost margin: 7.2M x $30 = $0.2B.",
"About +$2.2B. Break-even is near 11% churn, so test sensitivity."
],
[
"Estimate the number of electric vehicles in Bangalore.",
"Vehicles x electric share",
"12M registered vehicles x 3% electric.",
"About 360,000, mostly two-wheelers. Check against the transport registry."
],
[
"Estimate ad revenue for a photo-sharing social media app.",
"Daily users x ads x 365 x price per thousand",
"100M daily users x 30 ads x 365 = 1.1 trillion views at $3 per 1,000.",
"About $3.3B a year; a new app would earn less."
],
[
"What is the market size of the U.K. art market?",
"Global market x UK share",
"$60B world art sales x 18% UK share.",
"About $10.8B a year."
],
[
"Estimate the number of daily transactions handled by Visa worldwide.",
"Cards x transactions a day",
"4.5B cards x 0.15 transactions a day.",
"About 675M a day, or 7,800 a second on average."
]
],
"behavioural": [
[
"In layman terms, describe your day-to-day activities as a Product Manager.",
"Can you explain the job simply?",
"Use an analogy: I find which customer problem is worth solving, agree what to build and check that it worked. Then walk through one real day: data, users, team, decisions.",
"Avoid a list of meetings or jargon."
],
[
"How would you keep developers working on a product motivated and producing quality work?",
"Do you lead without authority?",
"Say how you share the customer problem early, involve engineers in solutions, protect focus, show impact and fix causes of low quality. Add one real example.",
"Do not suggest pizza or pressure is motivation."
],
[
"What are you looking for in your next role?",
"Motivation and role fit.",
"Name three things: problem space, ownership and learning. Link each to this role and one past result.",
"Do not lead with salary or criticise your current employer."
],
[
"You are a PM about to enter a product launch meeting with all stakeholders. How would you prepare?",
"Preparation and stakeholder control.",
"Confirm goal, audience and decisions; share a pre-read; check readiness, risks, owners and rollback; speak to likely objectors before the meeting. Close with go or no-go criteria.",
"Do not make the meeting the first time people hear a risk."
],
[
"If three top-priority items are requested for a release but engineering capacity is limited, and the client insists on all three, what will you do?",
"Prioritisation under pressure.",
"Understand the outcome behind each request, compare value, urgency, effort and dependency, then offer options: phase scope, move date or add capacity. Agree in writing.",
"Do not promise all three or let engineers absorb it silently."
],
[
"A senior client calls you early morning to complain that the B2B product is not working (with no details). How would you approach this?",
"Calm customer handling.",
"Acknowledge, collect impact, time, users and error, open an incident, give a next update time, then coordinate with support and engineering. Follow up after the fix.",
"Do not blame the client or guess a resolution time."
],
[
"A customer reported an issue with your .Net software in a public forum and threatened to switch platforms. How would you handle it?",
"Public accountability.",
"Reply quickly and politely, take details to a private channel, reproduce, provide a workaround and date, then update the public thread when fixed.",
"Do not argue publicly or offer compensation before knowing facts."
],
[
"Tell me about a time you investigated a problem on your team and had to dig through multiple layers to figure it out. Who did you talk to and what information proved most valuable?",
"Deep diving and curiosity.",
"STAR: first symptom, people you interviewed, evidence at each layer, true cause, action and result. Highlight the information that changed your view.",
"Do not stop at the first cause or make it only your heroic work."
],
[
"Where do you see yourself in 5 years?",
"Ambition with realism.",
"Describe skills and scope you want: owning larger outcomes, mentoring PMs and domain depth. Show how this role is the next step.",
"Avoid demanding a title by date or saying you want the interviewer's job."
],
[
"Why should Amazon not hire you?",
"Self-awareness and confidence.",
"Give one genuine preference or limitation, how you manage it and why it is workable. Example: if speed without customer evidence is required, I will challenge it.",
"Do not give a fake weakness or disqualify yourself on a core value."
],
[
"Tell me about a time you had conflict with a team member or manager.",
"Mature conflict handling.",
"STAR: shared goal, different views, how you listened, evidence used, agreement and relationship after. Use \"we\" for goal and \"I\" for your actions.",
"Do not present the other person as unreasonable."
],
[
"How do you prioritize Sales needs vs Engineering needs?",
"Balanced prioritisation.",
"Convert both to common outcomes: revenue, risk, customer impact and future speed. Reserve capacity for engineering health and make trade-offs visible.",
"Do not always favour the loudest or largest deal."
],
[
"Tell me about a time when you influenced engineering to build a particular feature.",
"Influence without authority.",
"STAR: customer evidence, engineering concern, small prototype or scope change, shared decision and result.",
"Do not say you simply escalated or ordered it."
],
[
"Tell me about a time when you used data to influence or persuade people.",
"Data storytelling.",
"State the decision, resistance, one clear metric, how you checked it, the recommendation and business result.",
"Do not list charts; admit uncertainty and what data could not show."
],
[
"Describe a complex topic as if I were a high school student who knows nothing about it.",
"Clear communication.",
"Pick UPI: it is like sending a parcel using an address rather than a map of the house. Your app asks your bank, the network routes it and the other bank confirms. Check understanding.",
"Avoid acronyms; one idea at a time."
],
[
"How do you know when to cut corners to get a product out the door?",
"Judgement on speed versus quality.",
"Cut reversible scope: polish, automation or rare cases. Never cut security, legal duties, data correctness or measurement. Record debt with an owner and date.",
"Do not define quality as optional."
],
[
"How do you prioritize requirements?",
"A repeatable decision method.",
"Start with goal, then evidence, reach, impact, confidence and effort; adjust for risk, dependency and strategy. Share the final trade-off.",
"A score helps discussion; it does not make the decision."
],
[
"How would you convince the Engineering team to build a very different product than they want to develop?",
"Respectful persuasion.",
"Learn their concern and vision, share user evidence, frame a common goal and test both options cheaply. Agree decision criteria before results.",
"Do not pretend their idea has no merit."
],
[
"How would you make something significantly simpler for a customer?",
"Simplification skill.",
"Watch the customer do the task, remove a decision, prefill known data, delay optional steps and explain errors. Measure completion and time.",
"Do not simply hide necessary information."
],
[
"How do you motivate a Product team?",
"Team leadership.",
"Clear mission, autonomy, visible customer impact, fair workload, recognition and quick removal of blockers. Tailor it through one-to-ones.",
"Do not treat every person as motivated by the same reward."
],
[
"You are the PM of a video conferencing app (pre-COVID). You ran a survey with 400,000 respondents: 40% gave a score of 2, and 40% gave a score of 4 (on a 1–5 scale). How would you use these results?",
"Reading data beyond averages.",
"The average is about 3 but opinions are polarised. Check sampling, then segment 2s and 4s by device, network, meeting size and role; read comments and fix the largest pain.",
"Do not report \"average satisfaction\"; bimodal data suggests two experiences."
],
[
"What is the most challenging project you have been on?",
"Resilience and complexity.",
"Choose a project with real constraints. Explain why it was hard, two or three decisions, measured result and lesson.",
"Do not spend most of the answer on background."
],
[
"What kind of project would you like to work on?",
"Role fit and energy.",
"Describe a problem type, users and scale, why it excites you and evidence you can do it. Link it to the team's work.",
"Avoid \"anything is fine\"."
],
[
"Was there a time when you disagreed with your manager’s decision? How did it play out, and what happened in the end?",
"Disagree and commit.",
"STAR: explain your evidence privately, listen to missing context, suggest a test, then support the final decision and report the outcome honestly.",
"Do not claim you were always right."
],
[
"As a PM, which is your favorite team to work with and why?",
"Collaboration style.",
"Choose one, perhaps engineering, because early joint problem solving improves the solution; then value design, data and sales too. Give an example.",
"Do not criticise another function."
],
[
"Your Engineering Manager wants to work on a new feature, but you have no bandwidth. How will you handle it?",
"Boundary setting.",
"Understand the feature's value, compare it with current goals and offer a swap, small discovery or later review. Decide together and record it.",
"Do not dismiss it or secretly add work."
],
[
"Tell me about a time when you made a product or process simpler for customers, with significant impact.",
"Customer impact.",
"STAR: observed friction, steps removed, test, before-and-after measure and what you learned. A genuine journey-redesign project fits well.",
"Give your own contribution and only numbers you can defend."
],
[
"How did you handle communicating with various types of stakeholders on a recent project, and what did you find most effective?",
"Communication by audience.",
"Map stakeholders by interest and influence. Executives receive outcome and risk; engineers need context and detail; support needs customer guidance. Give one example.",
"Do not say one weekly email worked for everyone."
],
[
"Tell us about yourself and your career.",
"Concise career story.",
"Present role, relevant past, strongest result, why this role. Keep it near 90 seconds and link analytics to product choices if true for you.",
"Do not read the resume year by year."
],
[
"Have you ever disagreed with your Engineering counterparts? What did you do when a build decision did not align with your original vision?",
"Technical collaboration.",
"Explain the original vision, engineering constraint, alternatives and shared principle. Say what changed and what customers gained.",
"Do not say engineers build whatever PM decides."
],
[
"How did you resolve conflict among different groups?",
"Facilitation.",
"Speak to groups separately, define the shared outcome, separate facts from preferences, agree criteria and assign a decision owner. Follow up.",
"Do not split the difference if it hurts the customer."
],
[
"Describe the most significant continuous improvement project you’ve led. What was the catalyst, and how did you approach it?",
"Continuous improvement.",
"STAR: trigger metric, root cause, baseline, small tests, process adopted and sustained gain.",
"Show how you kept the gain after the project ended."
],
[
"Tell me about a situation where things did not go as planned. What did you learn from it?",
"Learning from failure.",
"Choose a real miss, own your part, explain early signals, repair and one habit you changed. Finish with evidence the habit works.",
"Do not blame the team or offer a disguised success."
],
[
"How do you prioritize technical debt against new features?",
"Long-term thinking.",
"Quantify debt: incidents, slower delivery or blocked work. Treat it as investment, reserve capacity and put urgent risk ahead of small features.",
"Avoid a fixed percentage without explaining risk."
],
[
"Tell me about a time when you gave a simple solution to a complex problem.",
"Practical thinking.",
"Show why the problem looked complex, the insight that removed complexity, the simple action and its result.",
"Do not understate the effort to understand it."
],
[
"Tell me about a time when you changed your decision in a meeting based on stakeholder input. What was the situation, and what convinced you?",
"Openness to evidence.",
"STAR: your first recommendation, new information, how you publicly adjusted and the better outcome.",
"Do not make it sound like seniority changed your mind."
],
[
"YouTube traffic went down 5% — how would you report this issue to your manager?",
"Clear upward communication.",
"Lead with facts: traffic is down 5% since a stated time, affected segment and impact. Then known, unknown, action, owner and next update.",
"Do not wait for a full answer or present a guess as cause."
],
[
"Tell me about a time you had to change the way you work.",
"Adaptability.",
"Describe the change, what was hard, the new habit you built and measured effect on the team.",
"Do not complain about the change or skip the difficulty."
],
[
"Tell us about a time you had an idea your team was skeptical about. How did you convince them?",
"Conviction and testing.",
"STAR: acknowledge doubts, identify the riskiest assumption, run a small test and show results.",
"Do not imply everyone else lacked vision."
],
[
"How would you motivate your team to align around your idea?",
"Alignment.",
"Explain why now, invite objections, connect to each role's goal and let the team shape the solution. Agree owner and measure.",
"Alignment does not mean forced enthusiasm."
],
[
"How do you motivate a team?",
"Motivation principles.",
"Purpose, clarity, trust, growth and recognition. Show how you diagnosed one low-energy team and what changed.",
"Avoid relying only on bonuses."
],
[
"Provide an example of when you had to analyze a large amount of data and what insights you came up with.",
"Analytical depth.",
"State question, data size, cleaning, segmentation, main insight, decision and result. Genuine fraud or claims analysis can work well.",
"Do not list tools without a business decision."
],
[
"Tell me about a time when you were halfway to meeting your goal but had to pivot because the goal wasn’t right.",
"Courage to change direction.",
"Explain the first goal, evidence it was wrong, cost of continuing, new measure and how you brought people along.",
"Do not call a normal scope change a pivot."
],
[
"Can you tell me about a time when you had to deal with customer complaints?",
"Empathy and follow-through.",
"STAR: listen, confirm impact, solve today's problem, find repeated cause and close the loop.",
"Do not describe the customer as difficult without context."
],
[
"What do you enjoy about being a PM? What do you not enjoy?",
"Honest motivation.",
"Enjoy: turning unclear problems into customer value. Less enjoyable: repeated alignment, then show how you make it efficient.",
"Do not reject a core part of the job."
],
[
"Some companies don’t think they need PMs. Even Google didn’t have them for a while. What’s your opinion?",
"Role perspective.",
"The work of choosing and aligning always exists; the title may not. Small expert teams may share it, while scale and many stakeholders make a PM useful.",
"Do not claim products cannot exist without PMs."
],
[
"Tell me about a time you built something from 0 to 1.",
"End-to-end ownership.",
"Cover problem, evidence, smallest version, key trade-off, launch, metric and next iteration.",
"Do not call an existing feature 0 to 1."
],
[
"Tell me about a time when you had to manage upwards (aligning senior stakeholders).",
"Managing upward.",
"Explain the leader's concern, tailor evidence, offer options and recommend one. State the commitment and result.",
"Do not make it political or surprise them publicly."
],
[
"How do you deal with engineering challenges at your current job?",
"Technical judgement.",
"Ask about cause and options, agree customer impact, reduce scope if useful and shield investigation time. Give one current example without confidential detail.",
"Do not pretend to know the engineering answer."
],
[
"How will you communicate to your team that you made a mistake? What steps would you take?",
"Accountability.",
"Tell them promptly: what happened, impact, my responsibility, correction and next update. Invite input and prevent recurrence.",
"Do not hide, over-explain or seek reassurance."
],
[
"Tell me about a time when you faced a problem that had multiple possible solutions.",
"Option evaluation.",
"State criteria before choosing, compare two or three options, reveal uncertainty and explain why one won. Add the result.",
"Do not make the rejected option obviously foolish."
],
[
"If you only had one engineering resource, where would you invest it: fixing a critical bug or shipping a critical feature?",
"Risk judgement.",
"Fix it if it blocks users, money, security or data. If a safe workaround exists and the feature has a hard deadline, reconsider. Quantify both.",
"Do not answer without defining critical."
],
[
"How do you prioritize among competing features?",
"Prioritisation.",
"Use the current company goal to filter, then compare impact, evidence, effort and urgency. Say what you will not do.",
"Do not rely on RICE scores as objective truth."
],
[
"What is your superpower as a product manager?",
"Differentiation.",
"Name one strength, proof and benefit. Example: turning complex finance flows into simple journeys, supported by a real result you own.",
"Do not list five generic strengths."
],
[
"What would you do if your product is not growing despite high-quality execution?",
"Strategic diagnosis.",
"Check problem, target segment, value, distribution, price and market size. Interview lost users, test the weakest assumption, then pivot or stop.",
"Good delivery cannot fix a weak need."
],
[
"How do you handle missed deadlines or scope creep?",
"Delivery discipline.",
"Find the cause, tell stakeholders early, protect the core outcome and offer date or scope options. Improve change control afterwards.",
"Do not add people or overtime automatically."
],
[
"Share an example of a time when you empowered someone else.",
"Developing others.",
"STAR: identify their goal, give real ownership with support, step back and show their result.",
"Do not describe delegation of work you disliked."
],
[
"You’re a PM at Walmart. How would you ensure the development team accurately estimates their work?",
"Estimation practice.",
"Clarify outcomes, split work, include engineers and testers, use past delivery ranges and state unknowns. Review forecast against actual without blame.",
"A PM should not dictate story points."
],
[
"What is one career failure you faced? How did you deal with it?",
"Ownership and growth.",
"Choose a meaningful failure, your decision, impact, repair and changed behaviour. Keep it factual.",
"Avoid \"I work too hard\" and unresolved bitterness."
],
[
"What challenges in your previous role would you want to avoid in your new role?",
"Learning from environment.",
"Frame it positively: I work best with clear outcomes and access to users. Explain how you improved the earlier situation and ask how this team works.",
"Do not attack your former company."
],
[
"How do you define and track leading vs lagging indicators in product strategy?",
"Metric fluency.",
"Lagging shows final result, such as revenue; leading predicts it, such as activation. Validate the link, set owners and review leading weekly and lagging monthly.",
"Do not assume correlation or track too many."
],
[
"Tell me about a product you worked on that failed.",
"Honesty and product learning.",
"Explain the hypothesis, why it looked sensible, evidence of failure, decision to stop and lesson applied later.",
"Do not hide weak results behind good delivery."
],
[
"As a PM at Google, describe a time when you made a data-driven product decision with limited information.",
"Decision-making under uncertainty.",
"If you have not worked at Google, say so and use a real comparable case. State known facts, assumptions, reversible test, threshold and result.",
"Do not invent company experience."
],
[
"What makes a good PM?",
"Your view of the craft.",
"Customer insight, judgement, clear communication, delivery and learning from outcomes. Rank them and support one with experience.",
"Do not say PM is CEO of the product."
],
[
"Instagram’s recent profile grid update has sparked mixed feedback. As a Product Manager, how would you gather user insights and address negative feedback?",
"Handling feedback at scale.",
"Segment creators and viewers, combine reviews, interviews and behaviour, and separate dislike of change from broken use. Offer preview and thumbnail adjustment, then explain choices.",
"Do not reverse based only on the loudest posts."
],
[
"Your organization is undergoing a multi-year transformation. The product you’re leading has missed deadlines and faces cross-functional misalignment. How would you approach this, and what tools/methods would you use?",
"Turnaround leadership.",
"Confirm the outcome, map dependencies, reset scope and one roadmap, give clear owners, weekly risk review and small milestones. Use RACI, RAID and a decision log lightly.",
"Do not add governance before finding causes."
],
[
"Tell me about a time when you launched or brought a product to market. What challenges did you face?",
"Go-to-market ownership.",
"Describe target user, message, readiness, launch phase, a challenge, result and next change.",
"Do not present launch date as success."
],
[
"You’ve just been handed a 10% cut in the engineering budget. How would you still deliver on your roadmap?",
"Constraint management.",
"Recheck goals, stop low-value work, reduce scope and protect critical quality. Present outcomes at old and new budget.",
"Do not promise the same plan through overtime."
],
[
"Tell me about a time when you received harsh feedback. How did you react?",
"Coachability.",
"Quote the feedback briefly, your initial feeling, clarification, changed behaviour and later evidence.",
"Do not argue the feedback was unfair throughout."
],
[
"You are a senior PM for a data product. How would you prioritize between top customer requests, technical debt, and partner integration requirements?",
"Portfolio judgement.",
"Compare customer value, data trust, partner commitment and debt risk. Protect accuracy and security first, then maximise reusable value.",
"Do not let one named customer automatically define the roadmap."
],
[
"You are working across multiple teams, and everyone needs your time. How will you manage your time and ensure product success?",
"Focus and delegation.",
"Rank decisions only you can make, set office hours, use written updates, delegate and block deep work. Review time monthly.",
"Do not say you simply work longer."
],
[
"You are responsible for a product that involves multiple teams, and you need to get them on board with your strategy. How will you do it?",
"Shared strategy.",
"Learn each team's goal, draft the customer problem together, show benefits and costs, and agree one metric and escalation path.",
"Do not announce a completed strategy and call it alignment."
],
[
"Why should I hire you for this role?",
"Value proposition.",
"Match their three needs to three proofs: domain, execution and data. End with what you would contribute early.",
"Do not compare yourself with unknown candidates."
],
[
"How do you determine what customers want and need?",
"Research approach.",
"Interview for past behaviour, observe work, study data and support cases, then test willingness to use or pay. Triangulate.",
"Do not only ask what feature they want."
],
[
"What’s a successful brainstorming session you conducted, and why do you consider it successful?",
"Creative facilitation.",
"Explain the clear question, varied participants, silent ideas before discussion, selection criteria and a result that shipped or was tested.",
"Number of sticky notes is not success."
],
[
"Tell me about a time when you proactively identified an issue that would impact your team. How did you solve it?",
"Proactivity.",
"STAR: early signal, likely impact, people alerted, preventive action and avoided loss.",
"Do not exaggerate a danger that was already owned."
],
[
"Tell us about a situation where you had to earn the trust of a group to move forward.",
"Trust building.",
"Show why trust was low, listen first, make and keep a small promise, share credit and explain the longer result.",
"Do not claim trust came from one meeting."
],
[
"Why do you want to work at Google?",
"Company motivation.",
"Use a specific product, user scale and responsibility that match your experience, plus something you genuinely want to learn.",
"Do not praise perks or give an answer that fits any company."
],
[
"You’re a Facebook PM and want to build a restaurant review and booking platform like Yelp. How would you pitch it to your leader? What data would you need? What goal would you set?",
"Product pitch.",
"Problem: friends discuss food but booking is separate. Data: restaurant searches, page actions and partner interest. Pilot one city; goal: completed bookings from recommendations.",
"Show why Facebook has an advantage, and address trust and restaurant supply."
],
[
"How would you put together a team?",
"Team design.",
"Begin with outcome and missing skills: product, design, engineering, data and domain. Agree roles, varied perspectives and working norms.",
"Do not hire only people like you."
],
[
"How would you handle a situation where some workers believe they hold power over minorities in the workplace?",
"Inclusion and safety.",
"Protect affected people, listen, document and involve HR through the proper process. Stop unsafe behaviour and review power, pay and reporting barriers.",
"Do not mediate alone or promise complete secrecy."
],
[
"Tell me about a time when you had to challenge a teammate’s unpopular opinion.",
"Respectful challenge.",
"STAR: understand their reason privately, discuss evidence and effect, agree a safe next step and preserve respect.",
"An unpopular view is not automatically wrong; harmful conduct is different."
],
[
"Give an example of a mission or goal you didn’t think was achievable. How did you help your team try to achieve it? Were you successful?",
"Leading difficult goals.",
"State your concern honestly, split into milestones, find constraints, support the team and report results, even if partly met.",
"Do not hide doubts or invent success."
],
[
"Can you give us a few examples where you planned and conducted A/B tests?",
"Experiment literacy.",
"Give two real cases: hypothesis, random unit, primary metric, sample, duration, guardrail and decision. Include one losing test.",
"Do not call a before-and-after change an A/B test."
],
[
"Can you give me an example where you made changes to your app based on user feedback?",
"Customer listening.",
"Show repeated feedback, validation with data, change made, result and message back to users.",
"Do not say one comment directly set the roadmap."
],
[
"Tell me about a time when you didn’t have enough data to make the right decision. What did you do, and was it correct in the end?",
"Uncertain decisions.",
"Explain what was missing, why waiting was costly, the reversible step, your trigger to stop and actual result.",
"Do not judge the decision only by luck."
],
[
"Tell me about a time when you used data to reach a conclusion.",
"Evidence-led thinking.",
"State question, method, surprising result, alternative explanations, conclusion and action.",
"Avoid using data to defend a decision already made."
],
[
"How is your background and experience relevant to Fandom?",
"Relevant background.",
"Fandom serves communities and content. Link your user, platform or data work to fan discovery, contributor trust or monetisation; admit any domain gap.",
"Do not claim industry experience you lack."
],
[
"Tell me about a time when you had to mend your relationship with a colleague.",
"Repairing trust.",
"Acknowledge your part, ask for their view, agree a changed behaviour and show what improved over time.",
"Do not wait for the other person to apologise."
],
[
"What is an example of asking 5 Whys to a customer?",
"Root-cause interviewing.",
"Example: Why abandon? Could not upload. Why? File too big. Why? Phone scan. Why? No compression. Why? We never tested phones. Fix: compress on upload and test real devices.",
"Ask gently; five is a guide and there may be several causes."
],
[
"Who was your most difficult customer? How did you handle them?",
"Customer empathy.",
"STAR: explain the pressure behind behaviour, set clear expectations, solve the main issue and hold a respectful boundary.",
"Do not insult or identify the customer."
],
[
"What would you do to make sure Facebook employees do not feel lonely?",
"People and research.",
"Learn who feels lonely through optional research; support team rituals, interest groups, manager training and mental-health access. Track belonging by group.",
"Do not force social events or monitor individuals."
],
[
"Tell me about a time when you had to deal with ambiguity.",
"Comfort with ambiguity.",
"Turn unknowns into questions, choose a temporary goal, test the riskiest assumption and set a decision date. Give the result.",
"Do not say you waited for complete requirements."
],
[
"How do you know if your users are satisfied with your product?",
"Satisfaction measurement.",
"Combine retention and task success with CSAT, interviews and support reasons. Segment and check whether words match behaviour.",
"High usage may simply mean lack of choice."
],
[
"Describe a difficult technical concept to me.",
"Technical storytelling.",
"Explain an API as a restaurant waiter: you choose from a menu, the waiter carries a request to the kitchen and returns the result. Add one real product example and limits.",
"Do not hide behind terms or let the analogy replace the concept."
],
[
"How do you deal with a person who believes in orthodoxy and does not believe in metrics or feature validation?",
"Working with resistant people.",
"Understand the experience behind the belief, agree the desired outcome and offer a small low-risk test. Use customer stories as well as numbers.",
"Do not ridicule the person or claim metrics explain everything."
],
[
"How would you handle a HIPPO (Highest Paid Person’s Opinion) situation and resolve conflicts between HIPPOs?",
"Managing senior opinions.",
"Ask each leader's goal and evidence, agree criteria, test if possible and name one decision owner. Record and commit.",
"Do not play one senior leader against another."
],
[
"Provide an example where you took a product from inception to launch. What challenges did you face?",
"Whole-product ownership.",
"Walk through discovery, first version, build trade-off, launch and measured learning. Select the two toughest challenges.",
"Be clear which parts you personally owned."
],
[
"What makes you want to leave your current job, and why would Shopify keep you interested?",
"Positive career move.",
"State what you have learnt, the challenge you seek and why Shopify's merchant problems fit your experience.",
"Do not criticise your employer or say only higher pay."
],
[
"What makes you want to stay in Product Management long term?",
"Long-term motivation.",
"You enjoy repeatedly learning about people, making hard choices and seeing outcomes with a team. Mention the depth you want to build next.",
"Do not frame PM as a quick path to becoming CEO."
]
]
};
