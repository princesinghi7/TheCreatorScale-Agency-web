export const nav = [["Home","/"],["About","/about"],["Services","/services"],["For Brands","/for-brands"],["For Creators","/for-creators"],["Portfolio","/portfolio"],["Contact","/contact"]];
export const services = [
["Social Media Management","Content planning, calendars, post and carousel design, account management."],
["UGC Content Creation","User-generated content, product videos and creator-led campaigns."],
["Influencer Marketing","Creator discovery, outreach and campaign coordination."],
["Brand Collaborations","Connecting brands and creators, then managing the promotion."],
["Content Strategy","What to post, for whom and why, mapped to your goals."],
["Creative Campaigns","One idea carried across posts, Reels and creators."],
["Reels & Content Production","Short-form video, graphics and promotional content."],
["Digital Brand Growth","Campaign planning, positioning and audience engagement."]];
export const steps = [["Understand","We learn the brand, audience and goals."],["Strategize","We build a content and marketing plan."],["Create & Collaborate","We make content and bring in suitable creators."],["Grow & Improve","We review performance and improve the next round."]];
export const concepts = [["Café launch week","Campaigns","A seven-day opening story for a neighbourhood café."],["Skincare routine UGC","UGC","Creator-shot morning routines for a new product."],["Studio identity","Branding","A visual system for a fitness studio's feed."],["Festive carousel set","Social Media","Gift-guide carousels for a local retailer."],["Street-food Reels","Content Creation","Short vertical stories from the stall counter."]];
// Add only real reviews. The section stays hidden while this list is empty.
// Example: {name:"Person name", role:"Owner, JP Pause Cafe", text:"Their exact words"}
export const reviews:{name:string;role:string;text:string}[] = [];
export const details=[
["Content planning and calendars","Post and carousel design","Account management"],
["Product videos","User-generated content","Creator-led campaigns"],
["Creator discovery","Outreach","Campaign coordination"],
["Brand and creator matching","Promotional campaigns","Collaboration management"],
["Audience and goal review","Content themes","Publishing plan"],
["Campaign concept","Posts, Reels and creator roles","Review after launch"],
["Reels and short videos","Creative graphics","Promotional content"],
["Campaign planning","Brand positioning","Audience engagement strategy"]];
export const slug=(s:string)=>s.toLowerCase().replace(/[^a-z0-9]+/g,"-");
