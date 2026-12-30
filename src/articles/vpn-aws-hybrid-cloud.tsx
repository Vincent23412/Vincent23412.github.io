import hybridCloudCover from "./assets/aws-hybrid-cloud.jpg";

export default function VpnAwsHybridCloud() {
  return (
    <>
      <p><strong>從封包到混合雲：我的 VPN 探索筆記</strong> · PART 02 · Cloud Networking</p>
      <p>系列上篇 · <a href="?article=vpn-networking-fundamentals#articles">從封包到混合雲（上）：VPN 到底是怎麼運作的？</a></p>
      <figure>
        <img src={hybridCloudCover} alt="地端資料中心與 AWS 雲端資源的混合雲示意圖" width={1358} height={776} loading="lazy" />
      </figure>
      <h4>1. 前言</h4>
      <p>上篇把 VPN 封包想成一封套了兩層信封的信。外層地址負責把封包送到對端 Gateway，內層地址則保留真正的來源和目的地。把這個概念放到 AWS，就會遇到一個實際問題：一邊是地端機房，另一邊是 VPC，兩個網路要怎麼安全地互通？</p>
      <p>這篇從 Hybrid Cloud 的需求出發，再看 AWS Site-to-Site VPN、AWS Client VPN 和 Transit Gateway 分別在架構中扮演什麼角色。</p>
      <h4>2. Hybrid Cloud 與 VPN 的關係</h4>
      <p>如果應用程式都部署在 AWS 的同一個網路裡，很多時候靠 VPC 內的私人路由就夠了。企業同時保有地端系統時，雲端應用程式還需要一條路徑到地端。</p>
      <p>例如，公司可能因資料存放地點或內部政策而保留地端資料庫，再把應用程式部署到 AWS。</p>
      <p>為了讓 AWS 上的應用程式能透過 Private IP 存取地端服務，可以用 VPN 建立安全連線，再透過路由和防火牆控制兩邊允許的流量。</p>
      <p>如果應用程式要跨區域共用一份資料，還要另外考慮延遲、可用性和維護成本。</p>
      <p>這類結合地端環境（On-premises）與雲端環境的部署，就是常見的 Hybrid Cloud。</p>
      <p>VPN 處理的是網路連通與傳輸保護。資料存放位置、備份與存取政策仍要另外規劃。</p>
      <h4>3. AWS Site-to-Site VPN</h4>
      <p>AWS Site-to-Site VPN 在企業網路與 AWS 之間建立 IPsec 隧道。以地端資料中心連接 VPC 為例，企業端由自己的 VPN 設備處理封包，AWS 端則由 Virtual Private Gateway 或 Transit Gateway 接收隧道流量。</p>
      <p>它可以在企業的地端網路與 AWS 網路之間建立 IPsec Tunnel，讓兩邊不同網段的設備能夠透過 Private IP 互相存取。</p>
      <p>在 AWS 的架構中，通常會涉及以下幾個元件：</p>
      <ul>
        <li>Customer Gateway Device：位於企業端的實體或虛擬 VPN 設備。</li>
        <li>Customer Gateway：用來描述企業端 VPN 設備連線資訊的 AWS 資源。</li>
        <li>Virtual Private Gateway（VGW）：位於 AWS 端並連接至 VPC 的 VPN Gateway。</li>
        <li>VPN Connection：建立企業端與 AWS 端之間的 VPN 連線。</li>
      </ul>
      <p>除了 Virtual Private Gateway 之外，也可以使用 Transit Gateway 作為 AWS 端的 VPN 終結端。</p>
      <p>每條 AWS Site-to-Site VPN Connection 提供兩條 VPN Tunnel。配置兩條隧道並驗證切換，可以降低單一隧道故障對連線的影響。</p>
      <p>建立隧道後還要檢查兩端的路由。依選用的連線與 Gateway 類型，可以使用靜態路由或透過 BGP 交換網段。用 VPC 內的實際目的位址做往返測試，再用日誌或統計核對封包方向。</p>
      <h4>4. AWS Client VPN</h4>
      <p>AWS Client VPN 則可以理解為前面提到的 Remote Access VPN 在 AWS 上的應用。</p>
      <p>它是 AWS 提供的受管 VPN 服務，使用基於 OpenVPN 的技術建立安全連線，讓使用者不需要自行部署及維護 VPN Server。</p>
      <p>例如，今天有一台 EC2 位於 Private Subnet 中，我們不希望直接將它暴露在 Internet 上，就可以透過 AWS Client VPN，讓有權限的工程師從自己的電腦安全地存取該 EC2。</p>
      <p>身分驗證完成後，還要確認 Client VPN 的 Route、Authorization Rule，以及通往資源的安全群組規則。以 EC2 為例，可以針對實際需要的服務連接埠測試。</p>
      <h4>5. AWS Transit Gateway</h4>
      <p>Transit Gateway 是集中式的網路路由中樞，也可作為 AWS Site-to-Site VPN 在 AWS 端的終結點。</p>
      <p>假設 A 和 B 互通、B 和 C 也互通，仍需要確認 B 有 A 與 C 的路由，並允許兩者之間的流量轉送。這就是我理解 Transitive Routing 時最常用的例子。</p>
      <p><strong>Transitive Routing</strong> 在 Transit Gateway，從某個 Attachment 進來的封包，會查它所關聯的 Route Table。可以使用 Route Propagation 或靜態路由安排可達的網段，同時保留不同環境需要的隔離。</p>
      <p>透過 Transit Gateway，我們可以將多個 VPC、Site-to-Site VPN 等網路資源連接到同一個路由中樞，再透過 Transit Gateway 的 Route Table 集中管理不同網路之間的流量。</p>
      <p><strong>Hub-and-Spoke Architecture</strong> 把 Transit Gateway 當成 Hub，VPC、分公司和地端資料中心各自成為 Spoke。需要連通的網段經過中樞轉送。</p>
      <p>網路變多時，可以從中樞的路由表管理流量。實際排查再回到各 VPC、Subnet 或地端路由器，確認去程和回程都指到正確的下一跳。</p>
      <h4>6. 結語</h4>
      <p>寫文章真不容易</p>
    </>
  );
}
