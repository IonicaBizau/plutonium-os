$(document).ready(function () {
    
    $(document).on("click", ".group", function () {
        var $clickedGroup = $(this);
        var $next = $clickedGroup.next();
        while ($next.hasClass("friend") && !$next.hasClass("template")) {
            $next.toggle();
            $next = $next.next();
        }
    });

    // get the contacts
    $.ajax({
        type: "GET",
        url: "/api/getContacts",
        success: function (data) {
            // get the data
            var groups = data.output || data;

            // set logged as <username> text
            $(".loggedAs").text(groups.user_id);

            // get the jQuery templates for group and for friend
            var $groupTemplate = $(".template.group");
            var $friendTemplate = $(".template.friend");

            // each group
            for (var group in groups.friendsList) {
                // TODO Why a group can be "undefined"?
                if (group === "undefined") continue;
                // get the current group
                var cGroup = groups.friendsList[group];
                // create a new jQuery element
                var $newGroup = $groupTemplate.clone().removeClass("template");
                // set the group name
                $newGroup.find(".group-name").text(group);
                // set the friend count for each group
                $newGroup.find(".friend-count").text(Object.keys(groups.friendsList[group]).length);
                // append the $newGroup after the group template
                $groupTemplate.after($newGroup);
                // each friend in the current group
                for (var friend in cGroup) {
                    // create a new friend jQuery element from the friend template
                    var $newFriend = $friendTemplate.clone().removeClass("template");
                    // set the friend name
                    $newFriend.find(".friend-name").text(friend);
                    // set the avatar
                    // TODO How can we get the Yahoo avatar using the Yahoo API
                    $newFriend.find(".avatar").attr("src", "http://www.imvisible.ro/getAvatar.php?id=" + friend);
                    // set the username
                    $newFriend.find(".friend-username").text(cGroup[friend].username);
                    // append the new friend after the current group
                    $newGroup.after($newFriend);
                }
            }
        },
        // and yes, it's a json response
        dataType: "json"
    });
});
