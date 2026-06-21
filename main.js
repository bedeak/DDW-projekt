const { createApp, reactive, ref } = Vue

createApp({
    setup() {
        let vpis = reactive({
            nazov: "",
            ingrediencie: "",
            popis: "",
            obrazok: ""
        })

        let error = reactive({
            nazov: false,
            ingrediencie: false,
            popis: false,
            obrazok: false
        })



        const sendTo = () => {
            send.value = true

            if (!vpis.nazov || !vpis.ingrediencie || !vpis.popis || !vpis.obrazok) {
                error.nazov = !vpis.nazov
                error.ingrediencie = !vpis.ingrediencie
                error.popis = !vpis.popis
                error.obrazok = !vpis.obrazok
            } else {
                items.push({
                    nazov: vpis.nazov,
                    ingrediencie: vpis.ingrediencie,
                    popis: vpis.popis,
                    obrazok: vpis.obrazok,
                    suroviny: ref(false),
                    postup: ref(false)
                })

                vpis.nazov = "",
                    vpis.ingrediencie = "",
                    vpis.popis = "",
                    vpis.obrazok = ""

                for (let key in error) {
                    error[key] = false
                }
                hide.value = !hide.value
            }

        }

        let send = ref(false)

        let items = reactive([{
                nazov: "Najvláčnejšia olejová bábovka",
                ingrediencie: "3ks vajcia, 70ml olej, 100ml mlieko, 200g múka polohrubá, 190g cukor, 1 bal.prášok do pečiva, 1-2PL kakao",
                popis: "Ako prvé oddelíme žĺtky od bielkov. Bielky vyšľaháme na tuhý sneh. V druhej miske vyšľaháme vaječné žĺtky a postupne k nim pridávame cukor, olej, mlieko a ku koncu aj múku zmiešanú s práškom do pečiva. Nakoniec z toho vznikne tuhé cesto, do ktorého teraz jemne vmiešame vyšľahaný tuhý sneh z bielkov. Hotové cesto vylejeme do bábovkovej formy vymastenou maslou (alebo olejom) a vysypanou polohrubou múkou (alebo strúhankou). Ak chceme bábovku dvojfarebnú (mramorovú) stačí prvú polovicu cesta vyliať do formy a do druhej polovice pridať práškové kakao (ja používam holandské kakao). Dáme piecť do vyhriatej rúry na 180 °C cca 20-40 minút (už podľa znalosti svojej rúry). Po upečení necháme bábovku vychladnúť aspoň 15 minút a potom ju pomaly vyklopíme z formy. Ale veľmi pomaly! Pretože bábovka je naozaj veľmi jemná a krehká (veď preto je aj taká dobrá :). Nakoniec len pocukríme a podávame. Dúfam, že vám bude chutiť. Prajem dobrú chuť!",
                obrazok: "https://varecha.pravda.sk/usercontent/images/velky-recept115786_1621119468.jpg",
                suroviny: ref(false),
                postup: ref(false)
            },
            {
                nazov: "Bublanina ako pierko",
                ingrediencie: "4ks vajcia, 100ml olej, 125g cukor práškový, 200g múka polohrubá, 1 bal. prášok do pečiva, 100ml mlieko ",
                popis: "Žĺtky vymiešame s cukrom do peny. Pridáme postupne olej, múku rozmiešanú s práškom do pečiva, mlieko a nakoniec zľahka primiešame sneh z bielkov. Plech vymastíme tukom a vysypeme múkou a dáme do neho cesto. Na vrch cesta poukladáme odkvapkané višne bez kôstiek. Upečieme v predhriatej trúbe na 180 stupňov 35 minút. Po upečení necháme vychládnuť. Povrch posypeme práškovým cukrom. Pokrájame na kusy. Chutí výborne:-)",
                obrazok: "https://varecha.pravda.sk/usercontent/images/velky-recept47891_1554559739.jpg",
                suroviny: ref(false),
                postup: ref(false)
            },
            {
                nazov: "Čiernohorský rezeň",
                ingrediencie: "600g karé bravčové, korenie čierne mleté, soľ, olej na vyprážanie, múka hladká, syr tvrdý, 3ks väčšie zemiaky, 2ks vajce, 4 strúčiky cesnak, 3PL múka hladká, majorán, rasca, korenie čierne mleté, soľ",
                popis: "Mäso nakrájame na štyri 150 g rezne. Zľahka naklepeme, osolíme a okoreníme z každej strany. Cestíčko si pripravíme z nastrúhaných zemiakov, vajíčka, pretlačeného cesnaku, majoránu, rasce, soli, korenia a hladkej múky. Na panvičke rozpálime olej na vyprážanie a z cestíčka skúsime spraviť jednu placku, či máme správnu hustotu, a ak treba, pridáme ešte múku. Rezne obalíme v hladkej múke a potom v pripravenom zemiakovom cestíčku. Vložíme ich do dostatočného množstva rozpáleného oleja a z každej strany vyprážame dozlatista. Podávame posypaný nastrúhaným tvrdým syrom.",
                obrazok: "https://varecha.pravda.sk/uploady/velky-var22-mag-cernohor-4x.jpg",
                suroviny: ref(false),
                postup: ref(false)
            }
        ])

        let hide = ref(false)

        const hideThat = () => {
            hide.value = !hide.value

        }

        return {
            vpis,
            error,
            send,
            sendTo,
            items,
            hide,
            hideThat
        }
    }
}).mount('#app')