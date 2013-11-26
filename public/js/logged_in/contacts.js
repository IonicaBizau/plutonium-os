$(document).ready(function () {
    var groups = {
      "friendsList": {
        "Group 3": {
        },
        "Group 2": {
        },
        "Group 1": {
        }
      },
      "user_id": "username"
    };

    $(".loggedAs").text(groups.user_id);
    var $groupTemplate = $(".template.group");
    for (var group in groups.friendsList) {
        if (group === "undefined") continue;
        var $newGroup = $groupTemplate.clone().removeClass("template");
        $newGroup.find(".group-name").text(group);
        $newGroup.find(".friend-count").text(Object.keys(groups.friendsList[group]).length);
        $groupTemplate.after($newGroup);
    }
});
