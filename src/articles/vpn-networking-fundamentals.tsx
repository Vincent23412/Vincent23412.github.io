import vpnOverview from "./assets/vpn-connection-overview.png";
import packetEncapsulation from "./assets/vpn-packet-encapsulation.png";
import underlayOverlay from "./assets/vpn-underlay-overlay.png";
import siteToSite from "./assets/site-to-site-vpn.png";
import remoteAccess from "./assets/remote-access-vpn.png";
import internetExit from "./assets/internet-exit-vpn.png";

export default function VpnNetworkingFundamentals() {
  return (
    <>
      <p><strong>從封包到混合雲：我的 VPN 探索筆記</strong> · PART 01 · Networking Fundamentals</p>
      <p>系列下篇 · <a href="?article=vpn-aws-hybrid-cloud#articles">從封包到混合雲（下）：VPN 與 AWS 網路架構</a></p>
      <h4>1. 前言</h4>
      <p>前幾天處理實習任務時遇到一些 VPN 問題，想說可以寫篇文章，把自己從封包到網路架構的理解記下來。上篇先從日常的比喻開始，看看兩個原本分離的網路是怎麼連起來的。</p>
      <h4>2. VPN 是什麼？</h4>
      <p>VPN（Virtual Private Network，虛擬私人網路）可以把它想像成一條建立在公開道路上的私人通道。</p>
      <p>舉個例子，假設有一名間諜在敵國，需要將取得的資訊回傳到本國。這時候，他可能會先將資訊交給本國設立在當地的辦事處。為了避免信件在傳送途中遭到攔截，辦事處會先將信件內容加密，再透過既有的交通網路送回本國，最後由本國的辦事處進行解密，取得原始資訊。反方向的資訊傳遞也是如此。</p>
      <p>即使信件在途中被第三方攔截，對方也難以得知信件的實際內容。</p>
      <p>VPN 也是沿用既有的網路，在上面建立一條邏輯上的私人通道。在常見的加密 VPN 裡，資料進入通道前會被封裝並加密，到了另一端再解密、還原。</p>
      <h5>2.1 VPN 的定義與目的</h5>
      <p>透過上面的範例可以得知，VPN 就是在既有網路上建立的一條邏輯通道。以 Site-to-Site VPN 為例，通常會建立在兩個網路設備之間，如圖一所示。</p>
      <p>那麼，為什麼我們需要 VPN 呢？</p>
      <p>Internet 上的封包可能經過許多我們無法控制的設備。加密能保護封包裡的資料，讓旁人即使擷取到封包，也難以直接讀出原始內容。</p>
      <p>除了安全性之外，VPN 另一個重要的用途是建立不同網路之間的連通性。</p>
      <p>以 Site-to-Site VPN 為例，兩邊的 VPN Gateway 可以負責加解密和封包轉送。終端裝置沿用一般的 IP 路由，整個網段就能透過兩個 Gateway 和另一端通訊。</p>
      <p>這也是為什麼企業經常使用 VPN 來連接不同分公司、資料中心，甚至是地端機房與雲端環境。</p>
      <figure>
        <img src={vpnOverview} alt="兩端網路透過 VPN 閘道建立通道" width={1400} height={112} loading="lazy" />
      </figure>
      <h5>2.2 Tunneling 與 Encryption</h5>
      <p>接著進入 VPN 的概要運作方式。一個常見的加密 VPN 通常會涉及兩個重要的概念，分別是 Tunneling 與 Encryption。</p>
      <p><strong>Tunneling（隧道封裝）</strong></p>
      <p>回到剛才的例子。間諜先在信件上填好最終收件人，接著把信交給當地的辦事處代寄。</p>
      <p>辦事處會將這封信件套上另一個信封，並將外層信封的收件地址設定為本國的辦事處。當信件抵達本國後，再由當地的辦事處拆開外層信封，根據原本的收件人資訊，將信件送到老大手中。</p>
      <p>這個套上外殼的動作稱為 Encapsulation（封裝），而利用這種方式建立邏輯通道的技術，就是 Tunneling。</p>
      <p>以實際的網路環境為例，假設今天 A 機房的電腦要傳送資料給 B 機房的電腦，而兩個機房都使用 Private IP。總不可能直接拿區域網路的 Private IP 到公開網路上找對方吧？因為這些 IP 並不能直接透過 Internet 進行路由。</p>
      <p>因此，我們需要 VPN Gateway 幫忙將原始封包重新封裝，在原始封包之外增加一個能夠在底層網路中傳輸的 IP Header。原始的 IP Header 稱為 Inner IP Header，而新增的外層 IP Header 則稱為 Outer IP Header。</p>
      <p>當封包抵達對方的 VPN Gateway 後，就可以透過解封裝（Decapsulation）還原原始封包，再根據內部的目的 IP 將資料送到正確的電腦。</p>
      <figure>
        <img src={packetEncapsulation} alt="VPN 封裝時的內層與外層 IP 位址" width={1400} height={633} loading="lazy" />
      </figure>
      <p><strong>Encryption（加密）</strong></p>
      <p>即使已經決定好封包要送給誰，並完成了封裝，如果沒有進行加密，封包在傳送途中遭到攔截時，內容仍然可能被第三方讀取。</p>
      <p>因此，許多 VPN 還會透過加密機制來保護封包內容，讓只有持有正確金鑰的通訊對象才能解密並取得原始資訊。</p>
      <p>Tunneling 處理資料如何搭著既有網路抵達對端。Encryption 處理第三方擷取封包時能讀到什麼。這兩件事在加密 VPN 裡經常一起出現。</p>
      <h5>2.3 Underlay 與 Overlay Network</h5>
      <p>接著再透過 Encapsulation 的概念，介紹 Underlay Network 與 Overlay Network。</p>
      <p>以 Site-to-Site VPN 為例，它透過網路設備進行封裝，讓位於不同私人網路中的裝置，即使彼此相隔很遠，仍然可以使用 Private IP 互相存取。</p>
      <p>在這樣的封裝過程中，封包會包含兩組 IP Address，分別是 Inner IP 與 Outer IP。</p>
      <p>一樣以剛剛的間諜範例來說明，間諜會在原始信件上填寫自己的寄件地址，以及本國老大的收件地址。接著，辦事處會將這封信件放入另一個信封，並在外層填寫兩個辦事處的地址。</p>
      <p>原始信件保留原本的地址，外面的信封則多了一組能在既有交通網路上使用的地址。</p>
      <p>從間諜和收件人的角度來看，他們只關心信件能不能抵達。這個建構在底層傳輸網路之上的邏輯通訊關係，就是 Overlay Network。</p>
      <p>至於兩個辦事處之間實際用來傳送信件的交通網路，則可以理解為 Underlay Network。</p>
      <p>實際的 VPN 網路也是如此。終端設備只需要使用原本的 Private IP 進行通訊，而 VPN Gateway 則透過 Encapsulation 增加 Outer IP Header，利用 Underlay Network 將封包送到另一端。</p>
      <p>Overlay Network 依靠 Underlay Network 傳遞封包。建立 VPN 前，先確認兩個 Gateway 的外側位址能沿著底層網路彼此到達。</p>
      <figure>
        <img src={underlayOverlay} alt="VPN 的底層傳輸網路和上層邏輯網路" width={1400} height={1011} loading="lazy" />
      </figure>
      <h4>3. VPN 的種類</h4>
      <p>我用三種常見使用情境來分辨 VPN。先看連線的兩端是誰，再看流量的目的地在哪裡。</p>
      <h5>3.1 Site-to-Site VPN</h5>
      <p>Site-to-Site VPN 通常是由兩個網路設備建立 VPN Tunnel，讓位於不同網段的設備能夠安全地互相通訊，即使這些設備位於不同地點，也可以透過 Private IP 存取對方的資源。</p>
      <p><strong>優點：</strong></p>
      <ul>
        <li>終端電腦不需要個別安裝 VPN Client。</li>
        <li>可以一次建立整個網段之間的連線。</li>
        <li>由 VPN Gateway 集中處理加解密與通訊管理。</li>
        <li>不需要將內部服務直接暴露在 Internet 上。</li>
      </ul>
      <p><strong>缺點：</strong></p>
      <ul>
        <li>需要在兩端配置 VPN Gateway。</li>
        <li>需要處理路由、網段規劃與安全政策等設定。</li>
        <li>如果不同地點使用了重疊的 Private IP 網段，可能需要額外處理。</li>
        <li>VPN Gateway 發生故障時，可能影響整個網段的連線。</li>
      </ul>
      <p><strong>常見情境：</strong></p>
      <ul>
        <li>總公司與分公司之間的網路互連。</li>
        <li>不同資料中心之間的安全通訊。</li>
        <li>地端機房與 AWS VPC 之間的連線。</li>
      </ul>
      <figure>
        <img src={siteToSite} alt="Site-to-Site VPN 連接兩個私人網路" width={1400} height={822} loading="lazy" />
      </figure>
      <h5>3.2 Remote Access VPN</h5>
      <p>Remote Access VPN 是個人設備與遠端網路之間的 VPN 連線，也就是我們平常在學校或公司常使用的 VPN。</p>
      <p>通常會在電腦上安裝 VPN Client，接著透過 VPN Client 與遠端的 VPN Gateway 建立安全通道。完成身分驗證後，使用者就可以在權限允許的範圍內，安全地存取學校或公司的內部網路。</p>
      <p><strong>優點：</strong></p>
      <ul>
        <li>不需要實際位於公司或學校，就能存取內部資源。</li>
        <li>可以針對不同使用者設定不同的存取權限。</li>
        <li>可以搭配帳號密碼、憑證或 MFA 等身分驗證機制。</li>
        <li>適合需要經常變換工作地點的使用者。</li>
      </ul>
      <p><strong>缺點：</strong></p>
      <ul>
        <li>通常需要個別安裝及設定 VPN Client。</li>
        <li>需要管理大量使用者的帳號與 VPN 連線。</li>
        <li>VPN Gateway 可能成為效能瓶頸。</li>
        <li>如果使用者的終端設備遭到入侵，可能增加內部網路的安全風險。</li>
      </ul>
      <p><strong>常見情境：</strong></p>
      <ul>
        <li>員工在家工作時存取公司的內部系統。</li>
        <li>學生在校外存取學校的研究資源。</li>
        <li>工程師遠端管理位於企業內部網路的伺服器。</li>
      </ul>
      <figure>
        <img src={remoteAccess} alt="Remote Access VPN 連接個人裝置和遠端網路" width={1400} height={736} loading="lazy" />
      </figure>
      <h5>3.3 Internet Exit VPN</h5>
      <p>Internet Exit VPN 的連線方式與 Remote Access VPN 很相似。這個情境的目的地是外部網站，VPN Server 扮演網路出口。</p>
      <p>例如常見的 Surfshark VPN，使用者會先與 VPN Server 建立加密通道，接著將原本要送往外部網站的流量交給 VPN Server，由 VPN Server 代為轉送。</p>
      <p>對於經過 VPN 出口的流量，目標網站通常看到的是 VPN Server 的 Public IP。</p>
      <p><strong>優點：</strong></p>
      <ul>
        <li>可以使用位於不同國家或地區的網路出口。</li>
        <li>降低原始 Public IP 直接暴露給目標網站的機會。</li>
        <li>保護裝置與 VPN Server 之間的通訊流量。</li>
        <li>在使用公共 Wi-Fi 時，可以增加一層網路流量保護。</li>
      </ul>
      <p><strong>缺點：</strong></p>
      <ul>
        <li>使用者需要信任 VPN 服務提供者。</li>
        <li>VPN 業者仍可能取得部分使用者連線資訊。</li>
        <li>額外的網路轉送與加解密可能增加延遲。</li>
        <li>網站仍可能透過登入、Cookie 等方式辨識使用者。裝置與網站之間的內容保護仍仰賴 HTTPS。</li>
      </ul>
      <p><strong>常見情境：</strong></p>
      <ul>
        <li>使用公共 Wi-Fi 時保護網路流量。</li>
        <li>使用不同地區的網路出口。</li>
        <li>測試網站在不同國家或地區呈現的內容與服務。</li>
      </ul>
      <figure>
        <img src={internetExit} alt="Internet Exit VPN 透過 VPN 伺服器轉送流量" width={1400} height={532} loading="lazy" />
      </figure>
      <h4>4. 常見 VPN 的通訊協定與運作原理</h4>
      <p>前面介紹完封裝以及幾種常見的 VPN 使用情境，接下來想簡單說明 VPN 是如何建立安全連線並傳送加密資料的。</p>
      <p>我用兩個在企業環境常見的例子說明，分別是 IPsec 和 SSL/TLS VPN。</p>
      <h5>4.1 IPsec</h5>
      <p>IPsec（Internet Protocol Security）是一套在 IP 層提供安全保護的協定，常見於 Site-to-Site VPN。</p>
      <p>IKE（Internet Key Exchange）負責協商與維護安全關聯。ESP（Encapsulating Security Payload）可以依協商結果，替實際傳輸的封包提供加密與完整性保護。</p>
      <p>以 IKEv2 為例，整體流程可以簡單分成以下三個階段。</p>
      <p><strong>IKE_SA_INIT · 協商參數</strong></p>
      <p>兩端先交換提案、金鑰交換所需的公開值與 nonce，並選出彼此都支援的參數。</p>
      <p>可以把這個過程想像成兩台設備在正式開始通訊之前，先討論接下來要使用什麼樣的安全機制。</p>
      <p><strong>IKE_AUTH · 驗證對端</strong></p>
      <p>協商完安全參數後，雙方還需要確認對方是否為可信任的設備。</p>
      <p>雙方可透過預共享金鑰（PSK）或憑證驗證身分，也通常在這次交換建立第一組保護資料流量的 Child SA。</p>
      <p><strong>ESP · 傳送受保護的資料</strong></p>
      <p>當安全協商完成後，兩台設備就可以開始傳送受保護的封包。</p>
      <p>傳送端會對需要經過 VPN 的封包進行封裝及加密，接收端則會驗證封包、進行解密及還原，再將原始封包轉送到目的設備。</p>
      <p>後續封包沿用已建立的 Child SA 傳輸，直到需要更新或重新建立安全關聯。</p>
      <h5>4.2 SSL/TLS VPN</h5>
      <p>SSL/TLS VPN 則常見於個人電腦與企業網路設備之間的連線，例如前面提到的 Remote Access VPN。</p>
      <p>雖然名稱中仍然保留 SSL，但現代的安全實作主要使用 TLS 協定。</p>
      <p>它的運作方式與我們平常使用 HTTPS 有些相似。VPN Client 會先與 VPN Gateway 建立 TLS 安全連線，協商安全參數並驗證 Gateway 的身分。</p>
      <p>接著，使用者可以透過帳號密碼、憑證或 MFA 等方式完成身分驗證。驗證成功後，VPN Gateway 會根據使用者的權限，允許其存取特定的內部網路資源。</p>
      <p>在常見的 Site-to-Site 設計裡，IPsec 保護兩個網路之間的 IP 流量。TLS VPN 則常見於個人裝置連向遠端網路，實際支援的身分驗證與存取模式要看產品。</p>
      <h4>5. Full Tunnel 與 Split Tunnel</h4>
      <p>前面介紹了 VPN 的種類以及建立安全連線的方式，但有一個問題值得思考：當我們連上 VPN 之後，電腦產生的所有網路流量都需要經過 VPN 嗎？</p>
      <p>依照流量導向方式的不同，可以分為 Full Tunnel 與 Split Tunnel。</p>
      <h5>5.1 Full Tunnel</h5>
      <p>Full Tunnel 是指將使用者的一般網路流量都導向 VPN Gateway，不論是存取公司的內部系統，還是瀏覽 Google、YouTube 等外部網站，都會先經過 VPN Gateway，再由 Gateway 轉送到對應的目的地。</p>
      <p>這樣做的好處是企業可以集中管理網路流量，並透過 Firewall 等安全機制進行流量檢查。</p>
      <p>不過，因為所有流量都需要經過 VPN Gateway，因此可能增加設備的運算負擔與頻寬消耗，使用者也可能感受到較高的網路延遲。</p>
      <h5>5.2 Split Tunnel</h5>
      <p>Split Tunnel 則是只有符合特定條件的流量才會經過 VPN Tunnel，其餘流量仍然透過原本的網路連線進行傳輸。</p>
      <p>例如，今天我在家連上公司的 VPN，如果需要存取公司的內部 Git Server 或測試環境，這些流量就會經過公司的 VPN Gateway。但如果只是瀏覽 Google 或 YouTube，則可以直接透過家中的網路連線存取。</p>
      <p>這樣可以減少 VPN Gateway 的負擔，也能避免不必要的流量繞路。不過，沒有經過 VPN 的流量就不會受到公司 VPN Gateway 上的安全機制保護，因此企業需要在安全性、效能與管理成本之間進行取捨。</p>
      <p>下一篇把這些觀念放進 AWS，看看 VPN 如何連接地端機房、VPC 和遠端使用者。<a href="?article=vpn-aws-hybrid-cloud#articles">從封包到混合雲（下）：VPN 與 AWS 網路架構</a></p>
    </>
  );
}
