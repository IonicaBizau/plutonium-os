function findValue (parent, dotNot) {

    if (!dotNot) return undefined;

    var splits = dotNot.split(".");
    var value;

    for (var i = 0; i < splits.length; i++) {
        value = parent[splits[i]];
        if (value === undefined) return undefined;
        if (typeof value === "object") parent = value;
    }

    return value;
}

// https://gist.github.com/1119059
var lettering = function(
    a,                           // a DOM element
    b,                           // optional regexp (use /\S+/g for whole words)
    c,                           // placeholder
    d                            // placeholder
) {
  c=0,                           // init counter to 0
  a.innerHTML =                  // replace the html contents
    a.textContent.replace(       // with the text contents
      b || /\S/g,                // default regexp: single characters
      function(d){                // wrapped in
        return '<span class=char' + // spans with classnames (note: no need for attribute quoting)
          (++c) +                // char1 .. charN
          '>' +
          d +                    // char or word
          '</span>'
      }
    )
}

// show page from hash
function showHashPage () {
    // get hash and show the correct page
    $("[data-page]").hide();
    $("[data-page='" + location.hash + "']").show();
};
