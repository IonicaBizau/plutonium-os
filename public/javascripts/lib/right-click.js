(function (window) {

   $.contextMenu({
       selector: 'body',
       callback: function(key, options) {
           var m = "clicked: " + key;
           window.console && console.log(m) || alert(m);
       },
       items: {
           "edit": {name: "Edit", icon: "edit"},
           "cut": {name: "Cut", icon: "cut"},
           "copy": {name: "Copy", icon: "copy"},
           "paste": {name: "Paste", icon: "paste"},
           "delete": {name: "Delete", icon: "delete"},
           "sep1": "---------",
           "quit": {name: "Quit", icon: "quit"}
       }
   });

    window.kindly_os = window.kindly_os || {};
})(window);
