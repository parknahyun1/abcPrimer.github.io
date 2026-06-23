$(document).ready(function () {

    var colors = {
        'green': [1, 2, 6, 9, 12, 13, 16, 17, 21],   // html
        'yellow': [5, 7, 10, 15, 18, 20, 23, 24, 25, 26],    // css
        'blue': [3, 4, 8, 11, 14, 19, 20, 22] // jquery
    };

    // list background color
    $('.list-item').each(function (index) {
        var listIndex = index + 1;
        var $label = $(this).next('label');
        
        // html
        if (colors['green'].includes(listIndex)) {
            $label.css('background-color', '#a5fa26');
        }
        // css
        else if (colors['yellow'].includes(listIndex)) {
            $label.css('background-color', '#ffcc00');
        }
        // jquery
        else if (colors['blue'].includes(listIndex)) {
            $label.css('background-color', '#32ccff');
        }
    });

    // background lyrics play
var endCredits = {
    "itemA": "Started with a link,\nintended her to meet me\nAt the local Odd Future\nWolf Gang skatin' rink",
    "itemB": "I said one, two, three! \nplay the game again\nbutton을 눌러보자 쿵푸만큼 빨리\n중간에 내 맘 변해도 놀라지 말기\n혹시 끌리지 않니? \n그럼 excuse me\n자 전화해요 \n밤새 또 놀러 가요 함께\nRestart a game! \n돌진해 롤링해 블랑카!",
    "itemC": "click me \n실수라도 날 눌러봐 줘\n난 너를 기다린단 말야\n너의 작은 관심이\n날 하루 종일 웃게 하는 걸",
    "itemD": "Keep me in your orbit\nand you know\nyou'll drag me under\nKeep me in your orbit\nand you know\nyou'll drag me under\nAlone tonight\nYou can say I love you\nthrough the phone tonight",
    "itemE": "They say \nI talk with\nso much emphasis \Ooh,\nthey so sensitive",
    "itemF": "새로운 것\n새로운 form\n외로운 곳\n떠나가\nnew world\n목소리만 남아있다면\n선택을 해\ndo or die",
    "itemG": "We off the\ngrid, grid, grid, grid\nThis for my\nkid, kid, kid, kid\nEverything we did\nfor the crib did here\nFlexin' with\nthe business trip\nGoing cray, take some G6\nLit, lit, '76\nHe spit this\nWe off the\ngrid, grid, grid",
    "itemH": "Where do the good boys\ngo to hide away,\nhide away?\nI'm a good, good girl\nwho needs a little company\nLooking high and low\nsomeone let me know\nWhere do the good boys\ngo to hide away, hide away?\n(Hey!)",
    "itemI": "Sometimes it gets real hard\nAnd I need\nsome kind of output\nFor input twice\nthe size of my one inch mind",
    "itemJ": "Wanting\nneeding,\nwaiting\nFor you to justify my love\nI'm open and ready\nFor you to justify my love\nTo justify my love\nWanting, to justify\nWaiting, to justify my love\nPraying, to justify\nTo justify my love\nTo justify my love\nI'm open, to justify my love\nMy love",
    "itemK": "갈 길 잃은\nMC들의 나침반\n농구로 치면 나는 센터\n키보드로 치면\nHmmm\n난 Enter Key Press me\nThen I'll give you the answer",
    "itemL": "If I If I If I\n하고 싶었던 List들을\n못했기 때문에 다\n의미가 바뀌어버린 말\nIf I If I If I",
    "itemM": "Mark my words\nthat's all that I have\nMark my words\ngive you all I got\nIn every way I will\nYou're the only reason why\nOh I don't wanna live a lie\nMark my words\nMark my words",
    "itemN": "Right now, Right now\nBaby I don't\nCare about the other summer\n지금 내가 필요한 건\n더는 못 참아\nI wanna hear it\nRight now, Right now\nBaby I don't",
    "itemO": "Flexing like a\ngoddamn acrobat\nMe and karma\nvibe like that\nSpider boy\nking of thieves\nWeave your\nlittle webs of opacity",
    "itemP": "Just be patient,\nI'm a work in progress",
    "itemQ": "I'll quote\n on the road \nlike a twat\nAnd wind my way\nout of the city",
    "itemR": "Bass note,\ntreble,\nstereo control,\nhow low you go\nJust enough to make\nyour juices flow\nPress play,\ndon't stop,\nrotate,\ntoo hot",
    "itemS": "You gone ride or die b\nslide up on it\nDid you want\nlove or the diamonds on me",
    "itemT": "If a leopard\nnever changes\nits spots\nHow can I change\nwhat I've got?\nTransform,\ntransform,\ntransform,\ntransform\nWe don't punish the tiger\nfor catching its prey\nSo how am I\nthe one to blame",
    "itemU": "You You You You\nlike it's magnetic\nU U U U U U U\nsuper 이끌림\nYou You You You\nlike it's magnetic\nU U U U U U U U\nsuper 이끌림",
    "itemV": "Woo\nHey\nHigh visibility\nI think\nI've found the ability\nTo turn my thoughts \ninto a knife\nAnd cut through\nall the bullshit\nof this modern life\nI said \nhigh visibility\nThere is\nevery probability",
    "itemW": "<div class='title'>whitespace 확인하기</div><div class='songtitle'>Blank<br>Naoki</div><div class='whitespace-container'><span class='whitespace blink-text'>The whitespace was innocent for the man didn't paint with no colors</span></div><br><span class='clickable-word'>▶</span>",
    "itemX": "Overflow\n쏟아부은 맘이 넘쳐서\nOverflow\n후유증에 나 괴로울 뿐이니\n넌 Never mind\n이 또한 사랑하는 중이 아닐까요\nI love it\nOverflow\n너와 내가 넘치게 흘러서\n낮이든 새벽이\n시도 때도 없이 일렁이는 잔상에 Run\n어젯밤엔 꿈속에서조차 시달려\n어서 날 데리러 와 줘",
    "itemy": "Overflow\n쏟아부은 맘이 넘쳐서\nOverflow\n후유증에 나 괴로울 뿐이니\n넌 Never mind\n이 또한 사랑하는 중이 아닐까요\nI love it\nOverflow\n너와 내가 넘치게 흘러서\n낮이든 새벽이\n시도 때도 없이 일렁이는 잔상에 Run\n어젯밤엔 꿈속에서조차 시달려\n어서 날 데리러 와 줘",
    "itemZ": "My feet go\nBoom boom boom\nBoom boom boom\nBoom boom boom\nMy heart beats\nBoom boom boom\nBoom boom boom\nBoom boom boom\nHigh speed go\nZoom zoom zoom\nZoom zoom zoom\nZoom zoom zoom\nMy feet go\nBoom boom boom"
};



    // element content
    var randomElementContents = {
        "itemA": "<div class='title'>a를 눌러 새로운 링크로</div><div class='songtitle'>Fish<br>Tyler, The Creator</div>Started<br>with <span class='link-text blink-text'>a</span> link,<br>intended her<br>to meet me<br><span class='clickable-word'>▶</span>",
        "itemB": "<div class='title'>button을 꾸욱</div><div class='songtitle'>Peek–A–Boo<br>Red Velvet</div><input type='button' class='blink-text button' value='button'></input>을 눌러보자<br>쿵푸만큼 빨리<br>중간에 내 맘<br>변해도 놀라지 말기<br><span class='clickable-word'>▶</span>",
        "itemC": "<div class='title'>click을 click!</div><div class='songtitle'>눌러줘요 (Feat. Kid Wine, Jayci Yucca)<br>TOIL</div><span class='click blink-text'>click</span> me 실수라도 날 눌러봐 줘<br><span class='clickable-word'>▶</span>",
        "itemD": "<div class='title'>drag를 draggable하게!!</div><div class='songtitle'>NASA<br>Ariana Grande</div>Keep me in your orbit <br>and you know you'll <span class='blink-text draggable'>drag</span> me under<br><span class='clickable-word'>▶</span>",
        "itemE": "<div class='title'>emphasis 된 text를 보자</div><div class='songtitle'>Can't Tell Me Nothing<br>Kanye West</div>They say <br>I talk with <br>so much <span class='emphasis blink-text'>em</span><span class='emphasis2 blink-text'>ph</span><span class='emphasis3 blink-text'>as</span><span class='emphasis4 blink-text'>is</span><br><span class='clickable-word'>▶</span>",
        "itemF": "<div class='title'>form을 작성해보자</div><div class='songtitle'>Ash<br>SEVENTEEN</div><form class=‘form’><label for='username'>새로운</label><input type=text' value='것' placeholder='things' id='username'></div><div><label for='password'>새로운</label><input type='password' placeholder='form' value='form' id='password'></div>외로운<select name=formSelect class='form'><option value='곳'>곳</option><option value='것'>것</option><option value='시간'>시간</option></select></div><br><input type='submit' value='떠나가'></form><span class='clickable-word'>▶</span>",
        "itemG": "<div class='title'>grid를 보자</div><div class='songtitle'>We off the grid<br>Kanye West</div>We off the <div class='gridhover blink-text'>grid</div><span class='clickable-word'>▶</span>",
        "itemH": "<div class='title'>hide를 눌러 hide시키기</div><div class='songtitle'>Hide away<br>Daya</div>Where do the good boys<br>go to <span class='hide-text blink-text'>Hide</span> away, <span class='hide-text blink-text'>Hide</span> away?<br><span class='clickable-word'>▶</span>",
        "itemI": "<div class='title'>input 속 가사를 보자</div><div class='songtitle'>On The Wagon<br>Green Day</div>For <input class='input' type=text' value='input twice the size of my one inch mind'></input><br><span class='clickable-word'>▶</span>",
        "itemJ": "<div class='title'>justify를 눌러 정렬!</div><div class='songtitle'>Justify My Love<br>Madona</div>Waiting, to <div class='justify-button blink-text'>justify</div> <div class='justify'><div>my</div><div>love</div></div>Praying, to <div class='justify-button blink-text'>justify</div>To <div class='justify-button blink-text'>justify</div> <div class='justify'><div>my</div><div>love</div></div>To <div class='justify-button blink-text'>justify</div> <div class='justify'><div>my</div><div>love</div></div><br>I'm open, to <div class='justify-button blink-text'>justify</div> <div class='justify'><div>my</div><div>love</div></div><br><div class='justify'><div>my</div><div>love</div></div><span class='clickable-word'>▶</span>",
        "itemK": "<div class='title'>Enter Key Press!</div><div class='songtitle'>Watch Yo' Back ! (Feat. 데프콘, 바스코)<br>이현도 (D.O)</div>Hmmm 난 Enter Key Press me <br>Then I'll give you the answer<br><div class='keypressanswer' style='display: none;'></div><br><span class='clickable-word'>▶</span>",
        "itemL": "<div class='title'>작성된 lifmf 확인해보자</div><div class='songtitle'>IF I<br>SEVENTEEN</div>하고 싶었던<br><span class='list-button blink-text'>List</span><br><ol class='list'><li>그 점이 다시</li><li>내 앞에 돌아와</li><li>네가 되기를</li></ol>들을 못했기 때문에 다<br>의미가 바뀌어버린 말<br><span class='clickable-word'>▶</span>",
        "itemM": "<div class='title'>marking된 mark</div><div class='songtitle'>Mark My words<br>Justin Beiber</div><mark class='mark'>Mark</mark> my words<br>that's all that I have<br><mark class='mark'>Mark</mark> my words<br>give you all I got<br><span class='clickable-word'>▶</span>",
        "itemN": "<div class='title'>now?</div><div class='songtitle'>Right Now<br>New Jeans</div>Right <span class='now blink-text'>now</span><br>right <span class='now blink-text'>now</span><br>Baby I don't<br>Care about the other summer<br><span class='clickable-word'>▶</span>",
        "itemO": "<div class='title'>opacity에 마우스를 올려보자</div><div class='songtitle'>Karma<br>Taylor Swift</div>Spider-boy, king of thieves<br>Weave your little webs of <span class='opacity blink-text'>opacity</span><img src='web.svg' class='hidden-image' alt='Web SVG' style='opacity: 0; transition: opacity 1s;'><br><span class='clickable-word'>▶</span>",
        "itemP": "<div class='title'>progress를 완성시키자</div><div class='songtitle'>Work In Progress<br>Alan Jackson</div>Just be patient,<br>I'm a work in <span class='progressclick blink-text'>progress</span><br><progress class='progress' value='0' max='100'></progress><br><span class='clickable-word'>▶</span>",
        "itemQ": "<div class='title'>quotes로 인용하기</div><div class='songtitle'>A Cahnge Of Heart<br>The 1975</div>I'll quote<br><div class='quote-text'>on the road</div><br><div class='quote-text quote-text2'>on the road</div><br><div class='quote-text quote-text3'>on the road</div><br>like a twat<br><span class='clickable-word'>▶</span>",
        "itemR": "<div class='title'>rotate를 찾아보자</div><div class='songtitle'>2000 Watts<br>Michael Jackson</div><div class='lyrics blink-text' id='line1'>Press play</div><div class='lyrics blink-text' id='line2' style='display: none;'>don't stop</div><div class='lyrics' id='line3' style='display: none;'><div class='rotate' style='display: inline-block;'>rotate</div>,<br>too hot</div><span class='clickable-word'>▶</span>",
        "itemS": "<div class='title'>slide up을 눌러 slide up</div><div class='songtitle'>사랑은 연필로 쓰세요<br>전영록</div><div class='slide-text'>You gone ride or die b<div class='slide-button blink-text'>slide up</div> on it</div><span class='clickable-word'>▶</span>",
        "itemT": "<div class='title'>transform에 마우스를 올리면?</div><div class='songtitle'>Transform<br>Danel Caeser</div>How can I change what I've got?<br><div class='transform blink-text transform-rotate'>Transform</div><br><div class='transform blink-text transform-scale'>Transform</div><br><div class='transform blink-text transform-shake'>Transform</div><br><div class='transform blink-text transform-3d'>Transform</div><br><span class='clickable-word'>▶</span>",
        "itemU": "<div class='title'>u</div><div class='songtitle'>Magnetic<br>ILLIT</div>You You You You<br>like it's magnetic<br><u class=u>U U U U<br>U U U U</u><br>super 이끌림<br><span class='clickable-word'>▶</span>",
        "itemV": "<div class='title'>visibility를 찾아보자</div><div class='songtitle'>Mansfield 6.0<br>Bad//Dreems</div><div class='scrollable' style='height: 150px; overflow-y: scroll; padding: 10px;'> <p>Woo<br>Hey<br>...</p><span class='visibility-text' style='visibility: hidden; opacity: 0; transition: opacity 0.5s ease, visibility 0.5s ease;'>High visibility</span><br>I think I've found<br>the ability</p> </div><br><span class='clickable-word'>▶</span>",
        "itemW": "<div class='title'>whitespace 확인하기</div><div class='songtitle'>Blank<br>Naoki</div><div class='whitespace-container'><span class='whitespace'>The <span class='blink-text'>whitespace</span> was innocent for the man didn't paint with no colors</span></div><br><span class='clickable-word'>▶</span>",
        "itemX": "<div class='title'>overflow-x</div><div class='songtitle'>Overflow<br>VIVIZ</div><span class='overflowx'> <span class='overflowx-click blink-text'>Overflow</span><br>후유증에 나 괴로울 뿐이니<br>넌 Never mind 이 또한 사랑하는 중이 아닐까요 I love it<br><span class='overflowx-click blink-text'>Overflow</span><br>너와 내가 넘치게 흘러서</span><br><span class='clickable-word'>▶</span>",
        "itemY": "<div class='title'>overflow-y</div><div class='songtitle'>Overflow<br>VIVIZ</div><span class='overflowy'> <span class='overflowy-click blink-text'>Overflow</span><br>후유증에 나 괴로울 뿐이니<br>넌 Never mind 이 또한 사랑하는 중이 아닐까요 I love it<br><span class='overflowy-click blink-text'>Overflow</span><br>너와 내가 넘치게 흘러서</span><br><span class='clickable-word'>▶</span>",
        "itemZ": "<div class='title'>zoom을 zoom!</div><div class='songtitle'>BOOM<br>X Ambassadors</div>High speed go<br><span class='zoom blink-text'>zoom</span> <span class='zoom blink-text'>zoom</span> <span class='zoom blink-text'>zoom</span><br><span class='zoom blink-text'>zoom</span> <span class='zoom blink-text'>zoom</span> <span class='zoom blink-text'>zoom</span><br><span class='zoom blink-text'>zoom</span> <span class='zoom blink-text'>zoom</span> <span class='zoom blink-text'>zoom</span><br><span class='clickable-word'>▶</span>"

    };

    
    //justify-content
    const justifyStyles = ['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly'];
    let currentIndex = 0;

    //overflowx,y
    var overflowStatesX = ['visible', 'hidden', 'scroll', 'initial'];
    var overflowStatesY = ['visible', 'hidden', 'scroll', 'initial'];


    // random element
    function createRandomElement(id, text) {
        var content = randomElementContents[id] || `No specific content for ${text}`;
        var $element = $('<div class="random-element" id="elem-' + id + '"></div>').html(content);
        
        
        var elementWidth = $element.outerWidth();   
        var elementHeight = $element.outerHeight(); 
        var windowWidth = $(window).width();        
        var windowHeight = $(window).height();      

        // maxwidth, maxheight
        var maxLeft = windowWidth - elementWidth;   
        var maxTop = windowHeight - elementHeight;  

        //random position
        var left = Math.floor(Math.random() * maxLeft); 
        var top = Math.floor(Math.random() * maxTop);   

        $element.css({ left: left + 'px', top: top + 'px' });

        //a
        if (id === "itemA") {
            $element.find('.link-text').html("<a href='index.html' target='_blank'>a</a>");
        }


        //visibility
        if (id === "itemV") {
            $element.find('.scrollable').on('scroll', function () {
                var $visibilityText = $(this).find('.visibility-text');
                var scrollTop = $(this).scrollTop();
                var maxScroll = $(this)[0].scrollHeight - $(this).outerHeight();

                // scroll opacity
                if (scrollTop >= maxScroll / 2) {
                    $visibilityText.css({'visibility': 'visible', 'opacity': 1});
                } else {
                    $visibilityText.css({'visibility': 'hidden', 'opacity': 0});
                }
            });
        }

        // backgroundcolor of randomelementcontents
        var listIndex = $('#' + id).parent().index() + 1; 
        if (colors['green'].includes(listIndex)) {
            $element.css('background-color', '#a5fa26'); 
        } else if (colors['yellow'].includes(listIndex)) {
            $element.css('background-color', '#ffcc00'); 
        } else if (colors['blue'].includes(listIndex)) {
            $element.css('background-color', '#32ccff');
        }

        // button click event
        $('.random-elements').on('click', '.button', function () {
            var $button = $(this);
            var $popup = $('<div class="custom-popup">오! 아주 빨랐어요!</div>');

            // random position
            var randomSize = Math.floor(Math.random() * 50) + 50; //50px~100px
            var randomLeft = Math.floor(Math.random() * 100) + 20; // 20px~120px
            var randomTop = Math.floor(Math.random() * 50) + 10;   // 10px~60px

            // popup style
            $popup.css({
                'position': 'absolute',
                'left': $button.offset().left + randomLeft + 'px', 
                'top': $button.offset().top + randomTop + 'px',    
                'background-color': '#ffffff',
                'font-size': '1.6rem',
                'box-shadow': '0 0 10px rgba(0,0,0,0.2)',
                'z-index': '1000',
                'text-align': 'center',
                'display': 'none' 
            });

            $('body').append($popup);

            $popup.fadeIn(300).delay(3000).fadeOut(300, function () {
                $(this).remove();
            });
        });

        // click heart stamp 
        $('.random-elements').on('click', '.click', function () {
            $(this).css('cursor', 'pointer');
    
            var randomSize = Math.floor(Math.random() * 50) + 30;
            var $randomElement = $(this).closest('.random-element');
            var maxWidth = $randomElement.width() - randomSize;
            var maxHeight = $randomElement.height() - randomSize;
            var randomLeft = Math.floor(Math.random() * maxWidth);
            var randomTop = Math.floor(Math.random() * maxHeight);
    
            var $stamp = $('<img src="click-stamp.svg" class="stamp-image" />').css({
                'position': 'absolute',
                'width': randomSize + 'px',
                'height': randomSize + 'px',
                'left': randomLeft + 'px',
                'top': randomTop + 'px',
                'pointer-events': 'none'
            });
    
            $randomElement.append($stamp);
            setTimeout(function () {
                $stamp.fadeOut(500, function () {
                    $(this).remove();
                });
            }, 2000);
        });

        //draggable
        $element.find('.draggable').draggable({
            containment: $element
        });

        // progress click
        $element.find('.progressclick').on('click', function () {
            var $progressBar = $(this).next('.progress'); 
            var currentValue = parseInt($progressBar.val(), 10); 
            var maxValue = parseInt($progressBar.attr('max'), 10); 
            
            var increment = maxValue / 5;
            var newValue = currentValue + increment;
            if (newValue > maxValue) newValue = maxValue;
            $progressBar.val(newValue);

            // complete popup
            if (newValue >= maxValue) {
                var $popup = $('<div class="custom-popup">완료!</div>');
                $popup.css({
                    'position': 'absolute',
                    'left': $progressBar.offset().left + 20 + 'px',
                    'top': $progressBar.offset().top + 20 + 'px',
                    'background-color': '#ffffff',
                    'font-size': '1.6rem',
                    'box-shadow': '0 2px 10px rgba(0,0,0,0.2)',
                    'z-index': '1000',
                    'text-align': 'center',
                    'display': 'none'
                });
        
                $('body').append($popup);
                $popup.fadeIn(300).delay(3000).fadeOut(300, function () {
                    $(this).remove();
                });
            }
        });
        

        // hide-text 
        $element.find('.hide-text').on('click', function () {
            var $this = $(this);
            $(this).hide();
            var explanation = $('<div class="hide-explanation">사라졌다!</div>');
            explanation.insertAfter($this).fadeIn().delay(5000).fadeOut();
        });


        //keypress
        $(document).on('keypress', function (e) {
            if (e.which === 13) {  // enterkey code 13
                var $answerBox = $('.keypressanswer'); 
                var answerText = "This is Answer!";
                
                //remove text
                $answerBox.text('');
                $answerBox.show();
        
                //typing animation
                var index = 0;
                function typeAnimation() {
                    if (index < answerText.length) {
                        $answerBox.append(answerText[index]);
                        index++;
                        setTimeout(typeAnimation, 100); 
                    }
                }
                
                typeAnimation();
            }
        });

        //lyrics play
        $element.find('.clickable-word').on('click', function () {
            var creditText = endCredits[id];
            $('#endCredit').text(creditText);
            var creditHeight = $('#endCredit').outerHeight();
            $('#endCredit').css({ bottom: '-' + creditHeight + 'px', display: 'block' });
            var duration = (creditHeight + $(window).height()) * 3;
            $('#endCredit').animate({ bottom: '100%' }, duration, 'linear', function () {
                $(this).css('z-index', '100000');
            });
        });

        //grid
        $element.find('.gridhover').on('click', function () {
            var $gridContainer = $(this).next('.grid');

            if ($gridContainer.length) {
                // remove grid 
                $gridContainer.remove();
                $(this).css({
                    'margin-bottom': '0', // 여백 제거
                    'padding-bottom': '0'
                });
            } else {
                // put grid
                var gridHtml = `
                    <div class="grid">
                        <div class="griditem">grid는</div>
                        <div class="griditem">이렇게</div>
                        <div class="griditem">행과</div>
                        <div class="griditem">열을</div>
                        <div class="griditem">나눠</div>
                        <div class="griditem">표처럼</div>
                        <div class="griditem">만들 수 있는</div>
                        <div class="griditem">CSS 속성입니다.</div>
                    </div>`;

                $(this).after(gridHtml);

                $(this).next('.grid').css({
                    'display': 'grid',
                    'grid-template-columns': '1fr 1fr',
                    'justify-content': 'center',
                    'align-items': 'center',
                    'padding': '0',
                    'margin': '0',
                    'width': 'auto'
                });

                // griditem style
                $(this).next('.grid').find('.griditem').css({
                    'border': '1px solid gray',
                    'padding': '5px',
                    'text-align': 'center',
                    'display': 'flex',
                    'align-items': 'center',
                    'justify-content': 'center'
                });

                $(this).next('.grid').find('.griditem').hover(
                    function () {
                        $(this).css('background-color', 'rgb(228, 228, 228)');
                        $(this).css('cursor', 'pointer');
                    },
                    function () {
                        $(this).css('background-color', '');
                    }
                );
            }
        });



        //opacity
        $(document).on('mouseenter', '.opacity', function () {
            $(this).next('.hidden-image').css('opacity', '1');
        }).on('mouseleave', '.opacity', function () {
            $(this).next('.hidden-image').css('opacity', '0');
        });
        
        //whitespace
        $element.css({
            'background-color': $element.css('background-color') || '#ffffff', //maintain color
            'color': $element.css('color') || '#000000' 
        });
        
        $element.find('.whitespace-container').css({
            'width': '20rem', 
            'height': '8rem', 
            'overflow': 'hidden', 
            'margin-top': '1rem',
            'display': 'inline-block',
            'position': 'relative',
            'background': 'ffffff',
            'cursor': 'pointer'
        });
        
        $element.find('.whitespace').css({
            'white-space': 'pre-wrap', 
            'display': 'inline-block',
        });
        
        $element.find('.whitespace-container').hover(
            function() {
                $(this).css('overflow', 'visible'); 
                $(this).find('.whitespace').css('white-space', 'nowrap');
                $(this).find('.whitespace').css('background', '#ffffff');
            },
            function() {
                $(this).css('overflow', 'hidden'); 
                $(this).find('.whitespace').css('white-space', 'pre-wrap');
                $(this).find('.whitespace').css('text-align', 'start');
            }
        );

        //now
        $(document).on('click', '.now', function () {
            
            var currentDateTime = new Date($.now());
            var formattedDate = currentDateTime.toLocaleString(); 
        
            $(this).next('.date-time').remove();  
            $(this).after("<div class='date-time'>" + formattedDate + "</div>");
        });

        
        //rotate
        $(document).on('click', '#line1', function () {
            $('#line2').fadeIn();
        });
    
        $(document).on('click', '#line2', function () {
            $('#line3').fadeIn();
        });
    
        $(document).on('click', '.rotate', function () {
            $(this).toggleClass('rotate-animate');
        });
    
        //justify-content
        $element.find('.justify').css('display', 'flex');
        
        //slide up
        $element.find('.slide-button').on('click', function () {
        $element.find('.slide-text').slideUp('slow');
        });

        //zoom
        $(document).on('mouseenter', '.zoom', function () {
            $(this).css({
                'zoom': '1.5',  // zoom text
                'cursor': 'zoom-in'  
            });
        });

        $(document).on('mouseleave', '.zoom', function () {
            $(this).css({
                'zoom': '1',  // reset
                'cursor': 'default'
            });
        });

        //list
        $(document).ready(function () {
            $('.list').hide(); 
        
            // list-button hover
            $(document).on('mouseenter', '.list-button', function () {
                $('.list').fadeIn(300);
        
                $('.list li').each(function (index) {
                    $(this).css({
                        'position': 'relative',
                        'padding-left': '1rem',
                        'list-style-type': 'disc'
                    });
        
                    // underline animation
                    if (!$(this).find('.underline').length) {
                        $(this).append('<span class="underline"></span>');
                    }
        
                    var $underline = $(this).find('.underline');
                    $underline.css({
                        'position': 'absolute',
                        'left': 0,
                        'bottom': 0,
                        'width': '100%',
                        'height': '1px',
                        'background-color': '#000000',
                        'transform': 'scaleX(0)',
                        'transform-origin': 'left',
                        'transition': 'transform 0.5s ease'
                    });
        
                    setTimeout(function () {
                        $underline.css('transform', 'scaleX(1)'); 
                    }, index * 100);
                });
            });
        
            $(document).on('mouseleave', '.list-button', function () {
                $('.list').fadeOut(300);
                $('.underline').remove();
            });
        
            $('.random-element').css({
                'overflow': 'hidden',
                'padding-left': '2rem'
            });
        });
        

    //overflowx,y

    let currentOverflowIndexX = 0;
    let currentOverflowIndexY = 0;

    //overflowx
    if (id === "itemX") {
        $element.css({
            'width': 'auto',
            'white-space': 'normal',
            'overflow-x': 'visible'
        });

        $element.on('click', '.overflowx-click', function () {
            if (overflowStatesX[currentOverflowIndexX] === 'initial') {
                $element.css({
                    'width': 'auto',
                    'white-space': 'normal',
                    'overflow-x': 'visible'
                });
            } else {
                $element.css({
                    'width': '100px',
                    'white-space': 'nowrap',
                    'overflow-x': overflowStatesX[currentOverflowIndexX],
                    'text-align': 'center'
                });
            }
            currentOverflowIndexX = (currentOverflowIndexX + 1) % overflowStatesX.length;
        });
    }

    //overflowy
    if (id === "itemY") {
        $element.css({
            'height': 'auto',
            'white-space': 'normal',
            'overflow-y': 'visible'
        });

        $element.on('click', '.overflowy-click', function () {
            if (overflowStatesY[currentOverflowIndexY] === 'initial') {
                $element.css({
                    'height': 'auto',
                    'white-space': 'normal',
                    'overflow-y': 'visible',
                });
            } else {
                $element.css({
                    'height': '200px',
                    'white-space': 'nowrap',
                    'overflow-y': overflowStatesY[currentOverflowIndexY],
                });
            }
            currentOverflowIndexY = (currentOverflowIndexY + 1) % overflowStatesY.length;
        });
    }


        $('.random-elements').append($element);
    }

    //justify-content
    $(document).on('click', '.justify-button', function () {
        $('.justify').css('justify-content', justifyStyles[currentIndex]);
        currentIndex = (currentIndex + 1) % justifyStyles.length;
    });

    $('.list-item').on('change', function () {
        var id = $(this).attr('id');
        var text = $(this).next('label').text();
        var elementId = '#elem-' + id;

        if ($(this).is(':checked')) {
            $(elementId).remove();
            createRandomElement(id, text);
            $(elementId).fadeIn();
        } else {
            $(elementId).fadeOut();
        }
    });

    //body scroll
    $('body').css({
        'height': '150vh',
        'overflow-y': 'scroll'
    });

});
