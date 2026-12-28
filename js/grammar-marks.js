// Pinyin của các chữ trong cấu trúc và lời giải thích ngữ pháp
const GRAM_PY = Object.fromEntries(`小=xiǎo|第=dì|们=men|上=shàng|下=xià|里=li|外=wài|前=qián|后=hòu|会=huì|能=néng|可以=kěyǐ|想=xiǎng|要=yào|睡觉=shuìjiào|上课=shàngkè|什么=shénme|谁=shéi|哪儿=nǎr|怎么=zěnme|几=jǐ|多少=duōshao|这=zhè|那=nà|有的=yǒude|有些=yǒuxiē|二=èr|两=liǎng|很=hěn|非常=fēicháng|太=tài|真=zhēn|都=dōu|也=yě|在=zài|正在=zhèngzài|再=zài|还=hái|不=bù|没=méi|有=yǒu|不要=búyào|和=hé|对=duì|的=de|了=le|吗=ma|呢=ne|吧=ba|一下=yíxià|是=shì|去=qù|来=lái|坐=zuò|开=kāi|给=gěi|年=nián|月=yuè|日=rì|星期=xīngqī|点=diǎn|分=fēn|半=bàn|看看=kànkan|看一看=kàn yī kàn|大大的=dàdà de|高高兴兴=gāogāoxìngxìng|这么=zhème|那么=nàme|每=měi|条=tiáo|位=wèi|间=jiān|名=míng|次=cì|多=duō|多么=duōme|最=zuì|已经=yǐjīng|常=cháng|经常=jīngcháng|有时=yǒushí|别=bié|就=jiù|从=cóng|到=dào|往=wǎng|跟=gēn|离=lí|远=yuǎn|近=jìn|得=de|地=de|过=guo|着=zhe|什么的=shénme de|完=wán|好=hǎo|懂=dǒng|错=cuò|出来=chūlái|进去=jìnqù|起来=qǐlái|一=yī|点儿=diǎnr|比=bǐ|没有=méiyǒu|请=qǐng|叫=jiào|让=ràng|还是=háishi|快要=kuàiyào|就要=jiù yào|虽然=suīrán|但是=dànshì|因为=yīnwèi|所以=suǒyǐ|子=zi|家=jiā|员=yuán|应该=yīnggāi|该=gāi|需要=xūyào|愿意=yuànyì|见面=jiànmiàn|结婚=jiéhūn|洗澡=xǐzǎo|个个=gègè|张张=zhāng zhāng|把=bǎ|双=shuāng|张=zhāng|种=zhǒng|层=céng|封=fēng|比较=bǐjiào|更=gèng|特别=tèbié|挺=tǐng|极=jí|才=cái|刚=gāng|刚刚=gānggang|刚才=gāngcái|又=yòu|一直=yīzhí|总是=zǒngshì|大概=dàgài|一定=yīdìng|好像=hǎoxiàng|差不多=chàbuduō|当然=dāngrán|其实=qíshí|终于=zhōngyú|不用=bùyòng|不必=bùbì|为=wèi|为了=wèile|向=xiàng|关于=guānyú|根据=gēnjù|被=bèi|住=zhù|走=zǒu|下去=xiàqù|得很=de hěn|极了=jíle|一样=yīyàng|少=shǎo|早=zǎo|晚=wǎn|不比=bù bǐ|越来越=yuèláiyuè|越=yuè|除了=chúle|以外=yǐwài|起=qǐ|来说=láishuō|以前=yǐqián|以后=yǐhòu|的时候=de shíhou|中=zhōng|啊=a|看来=kànlai|看起来=kànqǐlái|看上去=kàn shàngqù|不是=bù shì|先=xiān|然后=ránhòu|或者=huòzhě|一边=yībiān|一会儿=yíhuìr|不但=bùdàn|而且=érqiě|如果=rúguǒ|的话=dehuà|只有=zhǐyǒu|只要=zhǐyào|两三个=liǎng sān ge|敢=gǎn|各=gè|任何=rènhé|此=cǐ|场=chǎng|顿=dùn|趟=tàng|一屋子=yī wūzi|一脸=yī liǎn|尤其=yóuqí|稍微=shāowēi|十分=shífēn|从来=cónglái|按时=ànshí|赶紧=gǎnjǐn|忽然=hūrán|本来=běnlái|往往=wǎngwǎng|偶尔=ǒu'ěr|重新=chóngxīn|故意=gùyì|互相=hùxiāng|却=què|也许=yěxǔ|恐怕=kǒngpà|竟然=jìngrán|究竟=jiūjìng|到底=dàodǐ|差=chà|千万=qiānwàn|只好=zhǐhǎo|随着=suízhe|由=yóu|对于=duìyú|作为=zuòwéi|按照=ànzhào|将=jiāng|与=yǔ|而=ér|等=děng|之=zhī|者=zhě|来得及=láidejí|来不及=láibují|有的是=yǒudeshì|说不定=shuōbudìng|方面=fāngmiàn|拿=ná|再也不=zàiyě bù|怎么都=zěnme dōu|也得=yě děi|就是了=jiùshìle|你=nǐ|你的=nǐ de|说什么也得=shuōshénme yě děi|没什么=méi shénme|死了=sǐ le|厉害=lìhai|得了=déle|不了=bùliǎo|难道=nándào|使=shǐ|选=xuǎn|收=shōu|当=dāng|做=zuò|不如=bùrú|相比=xiāngbǐ|不能不=bù néng bù|而是=ér shì|就是=jiùshì|既=jì|一方面=yìfāngmiàn|另一方面=lìngyìfāngmiàn|首先=shǒuxiān|其次=qícì|于是=yúshì|甚至=shènzhì|不仅=bùjǐn|不光=bùguāng|连=lián|尽管=jǐnguǎn|然而=rán'ér|不过=bùguò|否则=fǒuzé|要是=yàoshi|不管=bùguǎn|无论=wúlùn|既然=jìrán|由于=yóuyú|因此=yīncǐ|即使=jíshǐ|左右=zuǒyòu|大约=dàyuē|百分之=bǎifēnzhī|分之=fēn zhī|倍=bèi|彼此=bǐcǐ|如此=rúcǐ|本=běn|册=cè|朵=duǒ|届=jiè|群=qún|支=zhī|副=fù|过于=guòyú|相当=xiāngdāng|格外=géwài|极其=jíqí|曾经=céngjīng|立刻=lìkè|连忙=liánmáng|急忙=jímáng|始终=shǐzhōng|渐渐=jiànjiàn|早晚=zǎowǎn|尽量=jǐnliàng|亲自=qīnzì|便=biàn|似乎=sìhū|仿佛=fǎngfú|居然=jūrán|果然=guǒrán|毕竟=bìjìng|反正=fǎnzhèng|根本=gēnběn|简直=jiǎnzhí|的确=díquè|反而=fǎn'ér|白=bái|自从=zìcóng|朝=cháo|沿着=yánzhe|替=tì|凭=píng|据=jù|以及=yǐjí|从而=cóng'ér|总之=zǒngzhī|像=xiàng|似的=shìde|说=shuō|得不得了=de bùdéliǎo|用不着=yòngbuzháo|来看=láikàn|自=zì|以来=yǐlái|组成=zǔchéng|也不是=yě bù shì|白不=bái bù|真有你的=zhēn yǒu nǐ de|是什么=shì shénme|不得=bùdé|下来=xiàlái|有着=yǒuzhe|或是=huòshì|一旦=yīdàn|假如=jiǎrú|万一=wànyī|要不然=yàobùrán|不然=bùrán|因而=yīn'ér|可见=kějiàn|哪怕=nǎpà|不但不=bùdàn bù|为的是=wèideshì|就没有=jiù méiyǒu|超=chāo|反=fǎn|无=wú|亚=yà|准=zhǔn|化=huà|式=shì|型=xíng|性=xìng|人家=rénjia|串=chuàn|滴=dī|枝=zhī|扇=shàn|卷=juǎn|番=fān|一时=yīshí|仍旧=réngjiù|一向=yīxiàng|一再=yīzài|再三=zàisān|不禁=bùjīn|特地=tèdì|赶忙=gǎnmáng|未必=wèibì|倒是=dàoshi|干脆=gāncuì|明明=míngmíng|总算=zǒngsuàn|于=yú|至于=zhìyú|因=yīn|除=chú|不料=bùliào|所=suǒ|啦=la|嘛=ma|也好=yěhǎo|左=zuǒ|右=yòu|容易=róngyì|那倒=nà dào|算了=suànle|东一=dōng yī|西一=xī yī|为止=wéizhǐ|早不=zǎo bù|晚不=wǎn bù|看把=kàn bǎ|放着=fàng zhe|归=guī|了就=le jiù|看你=kàn nǐ|透了=tòu le|要么=yàome|虽=suī|但=dàn|凡是=fánshì|除非=chúfēi|就算=jiùsuàn|以便=yǐbiàn|亲=qīn|观=guān|界=jiè|坛=tán|制=zhì|恨不得=hènbude|巴不得=bābude|免不了=miǎnbùliǎo|犯不着=fànbuzháo|予以=yǔyǐ|有所=yǒusuǒ|何=hé|若干=ruògān|兹=zī|彼=bǐ|枚=méi|幢=zhuàng|缕=lǚ|丸=wán|人次=réncì|颇=pō|尤为=yóuwéi|愈加=yùjiā|越发=yuèfā|略=lüè|略微=lüèwēi|稍稍=shāoshāo|皆=jiē|均=jūn|一概=yīgài|统统=tǒngtǒng|唯独=wéidú|唯有=wéiyǒu|无非=wúfēi|姑且=gūqiě|暂且=zànqiě|历来=lìlái|向来=xiànglái|一经=yījīng|屡次=lǚcì|屡屡=lǚlǚ|连连=liánlián|一连=yīlián|按理=ànlǐ|不由得=bùyóude|趁机=chènjī|趁早=chènzǎo|毅然=yìrán|断然=duànrán|公然=gōngrán|刻意=kèyì|有意=yǒuyì|执意=zhíyì|照常=zhàocháng|照样=zhàoyàng|照例=zhàolì|不见得=bùjiànde|绝不=jué bù|无须=wúxū|不妨=bùfáng|何必=hébì|何尝=hé cháng|难怪=nánguài|怪不得=guàibude|宁可=nìngkě|宁愿=nìngyuàn|偏偏=piānpiān|恰巧=qiàqiǎo|务必=wùbì|势必=shìbì|必将=bìjiāng|索性=suǒxìng|终究=zhōngjiū|幸好=xìnghǎo|幸亏=xìngkuī|好在=hǎozài|本着=běnzhe|基于=jīyú|鉴于=jiànyú|经=jīng|依=yī|况且=kuàngqiě|加之=jiāzhī|乃至=nǎizhì|免得=miǎnde|以防=yǐ fáng|若=ruò|倘若=tǎngruò|罢了=bàle|也罢=yěbà|爱=ài|忽=hū|时=shí|或=huò|可=kě|带=dài|七=qī|八=bā|东=dōng|西=xī|不瞒你说=bù mán nǐ shuō|老实说=lǎoshi shuō|说真的=shuō zhēn de|归根到底=guīgēndàodǐ|总而言之=zǒng'éryánzhī|综上所述=zōngshàngsuǒshù|换句话说=huànjùhuàshuō|简言之=jiǎnyánzhī|概括来说=gàikuò láishuō|话是这么说=huà shì zhème shuō|话又说回来=huà yòu shuō huílái|可不=kěbù|是嘛=shì ma|还别说=hái biéshuō|真是的=zhēnshìde|你看你=nǐ kàn nǐ|退一步说=tuì yī bù shuō|无论如何=wúlùnrúhé|这样一来=zhèyàngyìlái|得要命=de yàomìng|要死=yào sǐ|都不=dōu bù|别提多=biétí duō|动不动就=dòngbudòng jiù|不亚于=bùyàyú|仅次于=jǐn cì yú|莫过于=mòguòyú|何至于=hé zhìyú|谈何容易=tánhéróngyì|看在=kàn zài|的面子上=de miànzi shàng|头儿=tóur|视=shì|而定=ér dìng|只是=zhǐshì|而已=éryǐ|之余=zhīyú|致以=zhìyǐ|值此=zhí cǐ|之际=zhījì|一来=yīlái|二来=èrlái|一则=yī zé|二则=èr zé|所谓=suǒwèi|也不=yě bù|与其=yǔqí|别看=biékàn|虽说=suīshuō|与否=yǔfǒu|假使=jiǎshǐ|假若=jiǎ ruò|纵然=zòngrán|纵使=zòngshǐ|故=gù|以至=yǐ zhì|别说=biéshuō|更不用说=gèng bùyòng shuō|不说=bù shuō|尚且=shàngqiě|何况=hékuàng|起见=qǐjiàn|以=yǐ|非=fēi|任=rèn|三个学生=sān gè xuésheng|桌子上=zhuōzi shàng|不想=bù xiǎng|睡一个觉=shuì yī gè jiào|上两节课=shàng liǎng jié kè|件=jiàn|块=kuài|杯=bēi|个=gè|太贵了=tài guì le|也都=yě dōu|我妈妈=wǒ māma|不有=bù yǒu|休息休息=xiūxi xiūxi|这样=zhèyàng|那样=nàyàng|大=dà|高=gāo|长=cháng|不常=bù cháng|离这儿两公里=lí zhèr liǎng gōnglǐ|红的=hóng de|没听懂=méi tīng dǒng|上下进出回过起=shàng xià jìn chū huí guò qǐ|有点儿=yǒudiǎnr|高一点儿=gāo yìdiǎnr|高三岁=gāo sān suì|他个子很高=tā gèzi hěn gāo|几个=jǐ gè|二十多个=èrshí duō gè|三个多月=sān gè duō yuè|画家=huàjiā|服务员=fúwù yuán|老=lǎo|老王=lǎo Wáng|见面他=jiànmiàn tā|见过一次面=jiàn guo yī cì miàn|辆=liàng|向他学习=xiàng tā xuéxí|不一样=bù yīyàng|一点儿也不=yìdiǎnr yě bù|的帮助下=de bāngzhù xià|三四天=sān sì tiān|不敢=bù gǎn|一点儿=yìdiǎnr|从来不=cónglái bù|从来没=cónglái méi|差点儿=chàdiǎnr|作者=zuòzhě|一天比一天=yī tiān bǐ yī tiān|再也没=zàiyě méi|疼得厉害=téng de lìhai|谁知道=shéi zhīdào|收拾收拾=shōushi shōushi|看一遍=kàn yī biàn|即使不=jíshǐ bù|十来个=shí lái gè|三分之一=sān fēn zhī yī|百分之十=bǎifēnzhī shí|本公司=běn gōngsī|不得了=bùdéliǎo|吃不得=chī bude|写有=xiě yǒu|带有=dài yǒu|我大他三岁=wǒ dà tā sān suì|如果不=rúguǒ bù|就不=jiù bù|即使再=jíshǐ zài|超市=chāoshì|多功能=duōgōngnéng|现代化=xiàndàihuà|中式=zhōng shì|大型=dàxíng|重要性=zhòngyàoxìng|翻一番=fān yī fān|考虑再三=kǎolǜ zàisān|特意=tèyì|生于=shēng yú|我所知道的=wǒ suǒ zhīdào de|问这问那=wèn zhè wèn nà|左等右等=zuǒ děng yòu děng|好容易=hǎoróngyì|好不容易=hǎobùróngyì|不看不知道=bù kàn bù zhīdào|一看吓一跳=yī kàn xià yī tiào|坏透了=huài tòu le|糟透了=zāo tòu le|后现代=hòu xiàndài|亲手=qīnshǒu|亲眼=qīnyǎn|人生观=rénshēngguān|学术界=xuéshù jiè|文坛=wén tán|公有制=gōng yǒu zhì|予以支持=yǔyǐ zhīchí|有所提高=yǒusuǒ tígāo|一些=yìxiē|一连三天=yīlián sān tiān|趁=chèn|不一定=bù yīdìng|何尝不=hé cháng bù|依我看=yī wǒ kàn|半信半疑=bànxìnbànyí|不大不小=bù dà bù xiǎo|或多或少=huòduōhuòshǎo|可大可小=kě dà kě xiǎo|连吃带喝=lián chī dài hē|七上八下=qīshàngbāxià|东张西望=dōngzhāngxīwàng|无人不知=wú rén bù zhī|无话可说=wúhuàkěshuō|自言自语=zìyánzìyǔ|的莫过于=de mòguòyú|没什么看头儿=méi shénme kàntour|大于=dàyú|高过=gāo guò|或不=huò bù|以至于=yǐzhìyú|安全=ānquán|方便=fāngbiàn|慎重=shènzhòng|不可=bù kě|最后=zuìhòu|前面=qiánmiàn|旁边=pángbiān`.split("|").map(x => x.split("=")));
// Chữ đọc khác tùy bài: "cấu trúc" → { chữ: pinyin }
const GRAM_PY_AT = { "应该、该、需要、得(děi)": { 得: "děi" }, "A + tính từ + 于/过 + B": { 过: "guò" }, "Động từ + 得/不得": { 不得: "bude" }, "算了、得了": { 得了: "déle" }, "Động từ + 得了/不了 (liǎo)": { 得了: "deliǎo", 不了: "buliǎo" } };
// Câu cần tô bằng tay: [ ] là phần cấu trúc, { } là phần thay được bằng từ khác. Các câu khác web tự dò theo cấu trúc
const GRAM_MARK = Object.fromEntries(`
他[睡]了一个好[觉]。
我买了[三本]{书}。
{我}[吃]{米饭}。
{她}[很]{漂亮}。
{今天}[星期日]。
{他}[二十岁]。
我[明天]{去}北京。
你{去}[不]{去}？
你{有}[没]{有}时间？
{他}[是]{医生}。
{我}[有]{一个哥哥}。
{桌子上}[有]{一个杯子}。
{学校后}[是]{医院}。
我[去]{超市买菜}。
我们[休息休息]吧。
他{说}[得]{很快}。
她汉语{说}[得]{很好}。
{我家}[离]{学校}很[远]。
我{学}了[一年]汉语。
{今天}[比]{昨天}冷。
{我}[比]{他}大两岁。
{我}[没有]{他}[那么]高。
你喝{茶}[还是]{咖啡}？
{我}[头很疼]。
我[一]{到家}[就]{睡觉}。
你想吃[什么]就吃[什么]。
我[把]{书}放[在]{桌子上}了。
请[把]{手机}[给]{我}。
我[把]{作业}写[完]了。
我的蛋糕[被]{弟弟}吃了。
我听[不懂]。
你看[得见]吗？
他来中国[两年了]。
他{说}汉语{说}[得]很好。
[一点儿也不]贵。
天气[一天比一天]热。
这个字我[怎么也]记[不]住。
{工作}[是]{工作}，{生活}[是]{生活}。
你{去}[也得]{去}，[不]{去}[也得]{去}。
{贵}[就]{贵}[点儿吧]。
你[把]{房间}{收拾}[一下]。
他{想}[来]{想}[去]，还是不去。
孩子{哭}[着]{哭}[着]睡着了。
他[说]{走}[就]{走}。
孩子们{唱}[的]{唱}，{跳}[的]{跳}。
{笑}[什么]{笑}！
[什么]{钱}[不]{钱}[的]，拿去吧。
免费的，[不]{吃}[白不]{吃}。
你{说}[什么就是什么]。
{我}[大]{他}[三岁]。
雨[不但没]停，[反而]更大了。
{朋友}[归]{朋友}，{钱}[归]{钱}。
{丢}[了就]{丢}[了]，没有关系。
他对我[爱]{理}[不]{理}。
他{看}[都没]{看}就走了。
他心里[七]{上}[八]{下}的。
[虽然]天气不好，[但是因为]有约，[所以]我还是去了。
[首先]介绍情况，[然后]讨论问题，[最后]总结。
{他}[回]到家，[吃]了饭，就[睡觉]了。
`.trim().split("\n").map(l => [l.replace(/[[\]{}]/g, ""), l]));
