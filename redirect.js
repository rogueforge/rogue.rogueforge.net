// rogue.rogueforge.net was the Roguelike Restoration Project's site (2005-2013).
// Send each old address to its page on rogueforge.net, everything else home.
(function () {
  var site = "https://rogueforge.net/";
  var map = {
    "rogue-3-4": "games/rogue-3-4/", "rogue-3-6": "games/rogue-3-6/", "rogue36": "games/rogue-3-6/",
    "rogue-4-22": "games/rogue-4-22/", "rogue-5-2": "games/rogue-5-2/", "rogue-5-3": "games/rogue-5-3/",
    "rogue-5-4": "games/rogue-5-4/", "rogue-5-4/dod54": "docs/dungeons-of-doom/",
    "super-rogue-9-0": "games/super-rogue-9-0/",
    "advanced-rogue-1-0": "games/advanced-rogue-1-0/",
    "advanced-rogue-5-8": "games/advanced-rogue-5-8/", "advanced-rogue-5-8/dod58": "docs/advanced-rogue-5-8-guide/",
    "advanced-rogue-5-8s": "games/advanced-rogue-5-8s/",
    "advanced-rogue-7-7": "games/advanced-rogue-7-7/", "advanced-rogue-7-7/dod77": "docs/advanced-rogue-7-7-guide/",
    "ultrarogue-1-07": "games/ultrarogue-1-07/", "xrogue-8-0": "games/xrogue-8-0/",
    "pc-rogue-1-48": "games/pc-rogue-1-48/", "rogomatic": "games/rogomatic/",
    "roguelike-restoration-project-2": "history/"
  };
  var parts = location.pathname.replace(/^\/+|\/+$/g, "").toLowerCase().split("/");
  var target = map[parts.slice(0, 2).join("/")] || map[parts[0]] || "";
  location.replace(site + target);
})();
