# chromium
# TODO Other dependencies

# sudo apt-get install devilspie2

rm -rf ~/.devilspie
mkdir ~/.devilspie
touch ~/.devilspie/darktable.ds

echo "(if (is (window_name) 'Kindly_APP')  " >> ~/.devilspie/darktable.ds
echo "    (begin                           " >> ~/.devilspie/darktable.ds
echo "        (below)                      " >> ~/.devilspie/darktable.ds
echo "        (stick)                      " >> ~/.devilspie/darktable.ds
echo "        (skip_pager)                 " >> ~/.devilspie/darktable.ds
echo "        (maximize)                   " >> ~/.devilspie/darktable.ds
echo "        (undecorate)                 " >> ~/.devilspie/darktable.ds
echo "    )                                " >> ~/.devilspie/darktable.ds
echo ")                                    " >> ~/.devilspie/darktable.ds
