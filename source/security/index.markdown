---
title: "安全"
description: "Home Assistant 高度重视安全。本页面包含我们如何处理安全问题、如何报告安全问题的相关信息，以及以往安全问题的信息。"
---

Home Assistant 高度重视安全。我们将竭尽全力确保用户的安全。

本页面旨在提供有关如何向我们报告安全问题以及我们如何处理这些问题的信息。此外，它还提供了我们[以往处理过的](#past-advisories)已报告安全问题的详细信息。

## 报告漏洞

那么，你在 Home Assistant 中发现了一个安全漏洞？请务必[**负责任地披露**](https://en.wikipedia.org/wiki/Coordinated_vulnerability_disclosure)，通过[使用 GitHub 的 Security Advisory 报告漏洞](https://github.com/home-assistant/core/security/advisories/new)向我们报告。

**切勿为安全漏洞创建公开的 issue！**

我们最感兴趣的是熟悉该平台的 Home Assistant 实际用户提交的报告，但欢迎所有高质量的贡献。请尽力为你的报告描述清晰且现实的影响。

为了用户的安全，请 🙏 在未通知我们并给我们至少 90 天时间发布修复版本之前，不要将漏洞公开。我们会尽力在 7 天内回复你的报告，并随时向你通报我们解决问题的进展，但请理解，Home Assistant 与许多开源项目一样，严重依赖并非全职资源的志愿者。由于其他职责，我们可能无法像你期望的那样迅速做出回应。

如果你打算撰写有关 Home Assistant 安全性的文章，请[与我们联系](mailto:hello@home-assistant.io)，以便我们确保所有说法都是正确的。

### 不符合条件的漏洞

我们不会接受以下类型的漏洞报告：

- 来自自动化工具或扫描器的报告。
- 没有可利用性证明的理论攻击。
- 由第三方应用程序或库导致的攻击（此类问题应报告给库的维护者）。
- 社会工程学攻击。
- 需要用户能够访问 Home Assistant 宿主系统的攻击。
- 涉及对用户设备的物理访问，或涉及已严重受损的设备或网络（如中间人攻击）的攻击。
- 需要用户安装其他恶意软件的攻击，例如第三方集成（integration）、应用（以前称为附加组件（add-on））或插件。
- 用户只能对自己设置执行的攻击。
- 针对已登录用户的权限提升攻击。Home Assistant 假定每个用户都是可信的，不强制执行用户权限。它假定每个已登录用户都拥有与所有者账户相同的访问权限（[更多信息](/home-assistant/docs/authentication/#user-accounts)）。

### 支持的版本

我们只接受针对 Home Assistant 最新稳定官方版本，或当前处于开发或 beta 测试阶段的更新版本的报告。最新版本可以在我们的 [GitHub releases 页面](https://github.com/home-assistant/core/releases)上找到。

我们不接受针对 Home Assistant 分支（fork）的报告。

### 严重性评分

如果你熟悉 [CVSS3.1](https://www.first.org/cvss/v3.1/specification-document)，请在报告中以向量字符串的形式提供漏洞评分。有一个[计算器](https://www.first.org/cvss/calculator/3.1)可以提供帮助。如果你不确定如何评分或无法评分，请在报告中说明，我们会进行研究。

如果你打算提供评分，请先熟悉 CVSS（我们强烈建议阅读[规范](https://www.first.org/cvss/v3.1/specification-document)和[评分指南](https://www.first.org/cvss/v3.1/user-guide#Scoring-Guide)），因为我们不会接受使用不当的报告。

### 公开披露与 CVE 分配

对于符合以下条件的有效漏洞，我们将发布 GitHub Security Advisories，并通过它们申请 CVE：

- 漏洞存在于 Home Assistant 本身，而非第三方库。
- 漏洞尚不为我们所知。
- 漏洞尚未被公众知晓。
- 仅为严重性为中等或更高的漏洞申请 CVE。

### 悬赏

作为一个开源项目，Home Assistant 无法为安全漏洞提供悬赏。不过，如果发现者愿意，我们当然会为其署名致谢。

## 以往的安全公告

以下是 Home Assistant 项目发布的以往安全公告列表。

**2026-10-29: 服务发现协议服务（SSDP）中的 SSRF**  
严重性：_中等（CVSS: 5.4）_  
详细信息：_[安全公告](https://github.com/home-assistant/core/security/advisories/GHSA-6456-4qg9-cqpj)_  
分配的 CVE：_[CVE-2026-91131](https://nvd.nist.gov/vuln/detail/CVE-2026-91131)_  
发现者：_[zdi-disclosures](https://github.com/zdi-disclosures)_  
修复于：_Home Assistant Core 2026.8.0_

**2026-09-16: 统计图表卡片中的 XSS**  
严重性：_高（CVSS: 8.8）_  
详细信息：_[安全公告](https://github.com/home-assistant/core/security/advisories/GHSA-wx4m-69m9-gx3m)_  
分配的 CVE：_[CVE-2026-91130](https://nvd.nist.gov/vuln/detail/CVE-2026-91130)_  
发现者：_[pwnpanda](https://github.com/pwnpanda)_  
修复于：_Home Assistant Core 2026.7.0_

**2026-09-16: mDNS 服务端请求伪造**  
严重性：_中等（CVSS: 5.4）_  
详细信息：_[安全公告](https://github.com/home-assistant/core/security/advisories/GHSA-4ghv-53cq-7wp3)_  
分配的 CVE：_[CVE-2026-91129](https://nvd.nist.gov/vuln/detail/CVE-2026-91129)_  
发现者：_[zdi-disclosures](https://github.com/zdi-disclosures)_  
修复于：_Home Assistant Core 2026.2.3_

**2026-07-31: 伴侣应用（Android）在未经用户确认的情况下将 NFC/QR 标签扫描转发给 Home Assistant，允许不受信任的调用者静默执行自动化**  
严重性：_高（CVSS: 7.1）_  
详细信息：_[安全公告](https://github.com/home-assistant/core/security/advisories/GHSA-2xqv-hwrf-983f)_  
分配的 CVE：_[CVE-2026-66060](https://nvd.nist.gov/vuln/detail/CVE-2026-66060)_  
发现者：_[briansongdev](https://github.com/briansongdev)_  
修复于：_Home Assistant for Android 2026.5.3_

**2026-07-31: 伴侣应用（iOS）在未经用户确认的情况下将 NFC/QR 标签扫描转发给 Home Assistant，允许不受信任的调用者静默执行自动化**  
严重性：_高（CVSS: 7.1）_  
详细信息：_[安全公告](https://github.com/home-assistant/core/security/advisories/GHSA-j23v-9672-677j)_  
分配的 CVE：_[CVE-2026-66061](https://nvd.nist.gov/vuln/detail/CVE-2026-66061)_  
发现者：_[briansongdev](https://github.com/briansongdev)_  
修复于：_Home Assistant for iOS 2026.5.0_

**2026-07-26: Home Assistant Companion（Android）`homeassistant://invite` 深度链接凭据钓鱼**  
严重性：_中等（CVSS: 4.3）_  
详细信息：_[安全公告](https://github.com/home-assistant/core/security/advisories/GHSA-68f4-97mf-f68w)_  
分配的 CVE：_[CVE-2026-59717](https://nvd.nist.gov/vuln/detail/CVE-2026-59717)_  
发现者：_[Akokonunes](https://github.com/Akokonunes)_  
修复于：_Home Assistant for Android 2026.6.1_

**2026-06-25: iOS 伴侣应用忽略内部 SSID 白名单 – 可能泄露访问令牌和传感器数据**  
严重性：_高（CVSS: 7.5）_  
详细信息：_[安全公告](https://github.com/home-assistant/core/security/advisories/GHSA-cm5v-547m-qh5h)_  
分配的 CVE：_[CVE-2026-55844](https://nvd.nist.gov/vuln/detail/CVE-2026-55844)_  
发现者：_[kaueraal](https://github.com/kaueraal)_  
修复于：_Home Assistant for iOS 2025.5.0_

**2026-06-18: Konnected alarm-panel 的开关状态和区域拓扑向局域网内未经身份验证的参与者泄露**  
严重性：_高（CVSS: 7.6）_  
详细信息：_[安全公告](https://github.com/home-assistant/core/security/advisories/GHSA-x84v-g949-293w)_  
分配的 CVE：_[CVE-2026-54317](https://nvd.nist.gov/vuln/detail/CVE-2026-54317)_  
发现者：_[Har1sh-k](https://github.com/Har1sh-k)_  
修复于：_Home Assistant Core 2026.6.0_

**2026-06-17: 导出的 BroadcastReceiver 允许本地应用伪造设备位置**  
严重性：_高（CVSS: 7.1）_  
详细信息：_[安全公告](https://github.com/home-assistant/core/security/advisories/GHSA-77r5-pw5w-mgj3)_  
分配的 CVE：_[CVE-2026-54318](https://nvd.nist.gov/vuln/detail/CVE-2026-54318)_  
发现者：_[waihankan](https://github.com/waihankan)_  
修复于：_Home Assistant for Android 2026.5.3_

**2026-05-11: 通过 WebView JS 桥回调注入进行跨源 iframe 访问令牌窃取**  
严重性：_高（CVSS: 8.3）_  
详细信息：_[安全公告](https://github.com/home-assistant/core/security/advisories/GHSA-7jp2-p2fw-mgvf)_  
分配的 CVE：_[CVE-2026-44698](https://nvd.nist.gov/vuln/detail/CVE-2026-44698)_  
发现者：_[Kwstubbs](https://github.com/Kwstubbs)_  
修复于：_Home Assistant for Android 2026.4.4 和 iOS 2026.4.1_

**2026-03-27: 通过恶意设备名称在地图卡片中存储 XSS**  
严重性：_中等_  
详细信息：_[安全公告](https://github.com/home-assistant/core/security/advisories/GHSA-r584-6283-p7xc)_  
分配的 CVE：_[CVE-2026-33044](https://nvd.nist.gov/vuln/detail/CVE-2026-33044)_  
发现者：_[pwnpanda](https://github.com/pwnpanda)_  
修复于：_Home Assistant Core 2026.1.2_

**2026-03-27: 历史图表卡片中的存储 XSS**  
严重性：_中等_  
详细信息：_[安全公告](https://github.com/home-assistant/core/security/advisories/GHSA-46j8-vpx8-6p72)_  
分配的 CVE：_[CVE-2026-33045](https://nvd.nist.gov/vuln/detail/CVE-2026-33045)_  
发现者：_[pwnpanda](https://github.com/pwnpanda)_  
修复于：_Home Assistant Core 2026.1.2_

**2026-03-27: 未经身份验证的应用（附加组件）端点通过宿主网络模式暴露给本地网络**
严重性：_严重（CVSS: 9.7）_  
详细信息：_[安全公告](https://github.com/home-assistant/core/security/advisories/GHSA-gh5m-4m97-c95h)_  
分配的 CVE：_[CVE-2026-34205](https://nvd.nist.gov/vuln/detail/CVE-2026-34205)_  
发现者：_[arturpragacz](https://github.com/arturpragacz)_  
修复于：_Home Assistant Supervisor 2026.03.2_  

**2025-10-14: 来自实体名称的图表工具提示中的存储 XSS**  
严重性：_高（CVSS: 8.5）_  
详细信息：_[安全公告](https://github.com/home-assistant/core/security/advisories/GHSA-mq77-rv97-285m)_  
分配的 CVE：_[CVE-2025-62172](https://nvd.nist.gov/vuln/detail/CVE-2025-62172)_  
发现者：_[pwnpanda](https://github.com/pwnpanda)_  
修复于：_Home Assistant Core 2025.10.2_

**2025-02-18: core 及所用库中对外请求的 SSL 验证不正确**  
严重性：_高（CVSS: 7.0）_  
详细信息：_[安全公告](https://github.com/home-assistant/core/security/advisories/GHSA-m3pm-rpgg-5wj6)_  
分配的 CVE：_[CVE-2025-25305](https://nvd.nist.gov/vuln/detail/CVE-2025-25305)_  
发现者：_[ReneNulschDE](https://github.com/ReneNulschDE)_  
修复于：_Home Assistant Core 2024.1.6_  

**2023-12-14: 用户账户向局域网内未经身份验证的参与者泄露**  
严重性：_中等（CVSS: 4.2）_  
详细信息：_[安全公告](https://github.com/home-assistant/core/security/advisories/GHSA-jqpc-rc7g-vf83)_  
分配的 CVE：_[CVE-2023-50715](https://nvd.nist.gov/vuln/detail/CVE-2023-50715)_  
发现者：_[r01k](https://github.com/r01k)_  
修复于：_Home Assistant Core 2023.12.3_  

**2023-10-19: `helpers/version/action.yml` 中的动作表达式注入**  
严重性：_低（这是一个内部项目）_  
详细信息：_[安全公告](https://github.com/home-assistant/core/security/advisories/GHSA-jff5-5j3g-vhqc)_  
发现者：_[Jorge Rosillo](https://github.com/jorgectf), [Peter Stöckli](https://github.com/p-) ([GitHub Security Lab](https://securitylab.github.com/))_  
修复于：_2023 年 9 月 5 日发布的 Home Assistant GitHub Actions_  

**2023-10-19: `MyActivity.kt` 中 Android WebView 的任意 URL 加载**  
严重性：_高（CVSS: 8.6）_  
详细信息：_[安全公告](https://github.com/home-assistant/core/security/advisories/GHSA-jvpm-q3hq-86rg)_  
分配的 CVE：_[CVE-2023-41898](https://nvd.nist.gov/vuln/detail/CVE-2023-41898)_  
发现者：_[Tony Torralba](https://github.com/atorralba) ([GitHub Security Lab](https://securitylab.github.com/))_  
修复于：_Home Assistant for Android 2023.9.2_  

**2023-10-19: Core 中的部分服务端请求伪造**  
严重性：_低_  
详细信息：_[安全公告](https://github.com/home-assistant/core/security/advisories/GHSA-4r74-h49q-rr3h)_  
分配的 CVE：_[CVE-2023-41899](https://nvd.nist.gov/vuln/detail/CVE-2023-41899)_  
发现者：_[Alvaro Muñoz](https://github.com/pwntester) ([GitHub Security Lab](https://securitylab.github.com/))_  
修复于：_Home Assistant Core 2023.9_  

**2023-10-19: iOS/macOS 原生应用中的客户端请求伪造**  
严重性：_高（CVSS: 8.6）_  
详细信息：_[安全公告](https://github.com/home-assistant/core/security/advisories/GHSA-h2jp-7grc-9xpp)_  
分配的 CVE：_[CVE-2023-44385](https://nvd.nist.gov/vuln/detail/CVE-2023-44385)_  
发现者：_[Alvaro Muñoz](https://github.com/pwntester) ([GitHub Security Lab](https://securitylab.github.com/))_  
修复于：_Home Assistant for iOS 2023.7_  

**2023-10-19: 通过 auth_callback 登录实现账户接管**  
严重性：_低_  
详细信息：_[安全公告](https://github.com/home-assistant/core/security/advisories/GHSA-qhhj-7hrc-gqj5)_  
分配的 CVE：_[CVE-2023-41893](https://nvd.nist.gov/vuln/detail/CVE-2023-41893)_  
发现者：_[Cure53](https://cure53.de/)（由 [Nabu Casa](https://www.nabucasa.com/) 资助）_  
修复于：_Home Assistant Core 2023.9_  

**2023-10-19: 通过 auth_callback 登录中的 javascript URI 实现完全接管**  
严重性：_严重_  
详细信息：_[安全公告](https://github.com/home-assistant/core/security/advisories/GHSA-jvxq-x42r-f7mv)_  
分配的 CVE：_[CVE-2023-41895](https://nvd.nist.gov/vuln/detail/CVE-2023-41895)_  
发现者：_[Cure53](https://cure53.de/)（由 [Nabu Casa](https://www.nabucasa.com/) 资助）_  
修复于：_Home Assistant Core 2023.9_  

**2023-10-19: 仅限本地的 webhook 可通过 SniTun 从外部访问**  
严重性：_低_  
详细信息：_[安全公告](https://github.com/home-assistant/core/security/advisories/GHSA-wx3j-3v2j-rf45)_  
分配的 CVE：_[CVE-2023-41894](https://nvd.nist.gov/vuln/detail/CVE-2023-41894)_  
发现者：_[Cure53](https://cure53.de/)（由 [Nabu Casa](https://www.nabucasa.com/) 资助）_  
修复于：_Home Assistant Core 2023.9_  

**2023-10-19: 安装伪造的 WS 服务器可实现完全接管**  
严重性：_严重_  
详细信息：_[安全公告](https://github.com/home-assistant/core/security/advisories/GHSA-cr83-q7r2-7f5q)_  
分配的 CVE：_[CVE-2023-41896](https://nvd.nist.gov/vuln/detail/CVE-2023-41896)_  
发现者：_[Cure53](https://cure53.de/)（由 [Nabu Casa](https://www.nabucasa.com/) 资助）_  
修复于：_Home Assistant Core 2023.9 及 `home-assistant-js-websocket` 8.2.0 (npm)_  

**2023-10-19: 缺少 XFO 头导致点击劫持**  
严重性：_严重_  
详细信息：_[安全公告](https://github.com/home-assistant/core/security/advisories/GHSA-935v-rmg9-44mw)  
分配的 CVE：_[CVE-2023-41897](https://nvd.nist.gov/vuln/detail/CVE-2023-41897)_  
发现者：_[Cure53](https://cure53.de/)（由 [Nabu Casa](https://www.nabucasa.com/) 资助）_  
修复于：_Home Assistant Core 2023.9_  

**2023-03-08: Supervisor API 身份验证绕过**  
严重性：_严重（CVSS: 10.0）_  
详细信息：_[安全公告](https://github.com/home-assistant/core/security/advisories/GHSA-2j8f-h4mr-qr25)_  
分配的 CVE：_[CVE-2023-27482](https://nvd.nist.gov/vuln/detail/CVE-2023-27482)_  
发现者：_[elttam](https://www.elttam.com/) 的 [Joseph Surin](https://jsur.in/)_  
修复于：_Home Assistant Core 2023.3.2、Home Assistant Supervisor 2023.03.3_  

**2017-10-11: Markdown 输出中的跨站脚本**  
严重性：_中（CVSS: 6.1）_  
详细信息：_[Pull request](https://github.com/home-assistant/frontend/pull/514)_  
分配的 CVE：_[CVE-2017-16782](https://nvd.nist.gov/vuln/detail/CVE-2017-16782)_  
发现者：_[intive.com](https://intive.com/) 的 Marcin Teodorczyk_  
修复于：_Home Assistant Core 0.57_  

---

_本安全页面深受 [OctoPrint](https://octoprint.org) 页面的启发。�️ 如果你喜欢 3D 打印，不妨去看看！_
