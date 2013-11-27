$(document).ready(function () {
    $.ajax({
        type: "GET",
        url: "/api/getContacts",
        success: function (data) {
            var groups = data.output || data;
            $(".loggedAs").text(groups.user_id);

            var $groupTemplate = $(".template.group");
            var $friendTemplate = $(".template.friend");

            for (var group in groups.friendsList) {
                if (group === "undefined") continue;
                var cGroup = groups.friendsList[group];
                var $newGroup = $groupTemplate.clone().removeClass("template");
                $newGroup.find(".group-name").text(group);
                $newGroup.find(".friend-count").text(Object.keys(groups.friendsList[group]).length);
                $groupTemplate.after($newGroup);
                for (var friend in cGroup) {
                    var $newFriend = $friendTemplate.clone().removeClass("template");
                    $newFriend.find(".friend-name").text(friend);
                    $newFriend.find(".avatar").attr("src", "http://www.imvisible.ro/getAvatar.php?id=" + friend);
                    $newFriend.find(".friend-username").text(cGroup[friend].username);
                    $newGroup.after($newFriend);
                }
            }
        },
        dataType: "json"
    });
});
