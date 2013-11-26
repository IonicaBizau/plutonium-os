$(document).ready(function () {
    $.ajax({
        type: "GET",
        url: "/api/getContacts",
        success: function (data) {
            var groups = data.output || data;
            $(".loggedAs").text(groups.user_id);
            var $groupTemplate = $(".template.group");
            for (var group in groups.friendsList) {
                if (group === "undefined") continue;
                var $newGroup = $groupTemplate.clone().removeClass("template");
                $newGroup.find(".group-name").text(group);
                $newGroup.find(".friend-count").text(Object.keys(groups.friendsList[group]).length);
                $groupTemplate.after($newGroup);
            }
        },
        dataType: "json"
    });
});
