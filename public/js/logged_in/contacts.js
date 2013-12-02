var Conversation = {
    start: function (friendId) {
        $API.runBash('johnnys-webview http://' + window.location.host + '/html/messages/conversation.html?id=' + friendId +  ' &');
    }
};
$(document).ready(function () {
    
    $(document).on("click", ".group", function () {
        var $clickedGroup = $(this);
        toggleFriendsFromGroup({group: $clickedGroup});
        var groups = JSON.parse(localStorage.groups || "{}");
        var groupName = $clickedGroup.attr("data-group");
        var thisGroup = groups[groupName] || {};
        groups[groupName] = thisGroup;
        if (thisGroup.expanded === false) {
            thisGroup.expanded = true;
        } else if (thisGroup.expanded === true) {
            thisGroup.expanded = false;
        } else if (thisGroup.expanded === undefined) {
            thisGroup.expanded = false;
        }
        localStorage.groups = JSON.stringify(groups);
    }).on("dblclick", ".friend", function () {
        var friendId = $(this).attr("data-friend-id");
        Conversation.start(friendId);
    });

    function toggleFriendsFromGroup (options) {
        var $group = options.group;
        var $next = $group.next();
        while ($next.hasClass("friend") && !$next.hasClass("template")) {
            $next.toggle();
            $next = $next.next();
        }
    }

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
                $newGroup.attr("data-group", group);
                // append the $newGroup after the group template
                $groupTemplate.after($newGroup);
                // each friend in the current group
                for (var friend in cGroup) {
                    if (friend.indexOf("@") !== -1) {
                        friend = friend.substring(0, friend.indexOf("@"));
                        cGroup[friend] = {
                            username: friend
                        };
                    }
                    // create a new friend jQuery element from the friend template
                    var $newFriend = $friendTemplate.clone().removeClass("template");
                    // set the friend name
                    $newFriend.find(".friend-name").text(friend);
                    $newFriend.attr("data-friend-id", friend);
                    // set the avatar
                    // TODO How can we get the Yahoo avatar using the Yahoo API
                    $newFriend.find(".avatar").attr("src", "http://www.imvisible.ro/getAvatar.php?id=" + friend);
                    // set the username
                    $newFriend.find(".friend-username").text(cGroup[friend].username);
                    // append the new friend after the current group
                    $newGroup.after($newFriend);
                }
            }
            var lsGroups = JSON.parse(localStorage.groups || "{}");
            for (var gr in lsGroups) {
                if (lsGroups[gr].expanded) continue;
                toggleFriendsFromGroup({group: $("[data-group='" + gr + "'].group")});
            }
        },
        // and yes, it's a json response
        dataType: "json"
    });

    /*
     *  Clicking on 'About this app' link
     * */
    $("a.about").on("click", function () {
        $API.runBash('johnnys-webview http://' + window.location.host + '/html/docs/about.html 400 300 &');
        return false;
    });

    /*
     *
     *  Web sockets
     *  */

    var socket = io.connect('//localhost:8080');

    socket.on('conversation.start', function(data) {
        Conversation.start(data.friendId);
    });
});
