---
title: "Nest 桌面端身份验证弃用"
description: "Nest Home Assistant 集成推荐的主要身份验证方法（称为 Desktop、Installed App 或 OOB 身份验证）已于 2022 年 2 月 28 日对新用户弃用，并将于 2022 年 10 月 3 日对所有用户禁用。"
---

Nest Home Assistant 集成推荐的主要身份验证方法（称为 *Desktop*、*Installed App* 或 *OOB* 身份验证）已于 2022 年 2 月 28 日对新用户弃用，并将于 2022 年 10 月 3 日对所有用户禁用。详情请参阅 [Google 开发者博客](https://developers.googleblog.com/2022/02/making-oauth-flows-safer.html#disallowed-oob)。

**现有用户必须在 2022 年 10 月 3 日之前升级到 *Web Auth* 凭据。**

## 新用户

新用户可以毫无问题地使用 *Web Auth* 注册。请遵循[文档](/home-assistant/integrations/nest/)，该文档已更新为使用 *Web Auth* 以及使用 Home Assistant `2022.6` 或更新版本的 *My Home Assistant* 重定向 URL。

## 现有用户：App Auth

如果您之前使用 *App Auth* 成功配置了 Nest 和 Home Assistant，请按照[已弃用的 App Auth 凭据](/home-assistant/integrations/nest/#deprecated-app-auth-credentials)中的说明操作。

Nest 现在完全通过 UI 使用[应用程序凭据（Application Credentials）](/home-assistant/integrations/application_credentials/)进行配置，配置流程将引导您以正确的方式创建新凭据。

您需要在 10 月之前升级到 *Web Auth*，以避免服务中断。

## 现有用户：Web Auth

使用 *Web Auth* 注册的用户不受 App Auth 弃用的影响。但是，从 `2022.6` 开始，*My Home Assistant* URL 现在是默认的重定向 URL，可能需要在 Google Cloud Console 中进行更新，以避免出现 `redirect_uri_mismatch`（[更多信息](/home-assistant/integrations/nest/#troubleshooting)）。

# 背景

OAuth out-of-band 流程旨在支持无法像 Web 应用程序那样支持重定向 URI 的原生应用程序，这对 Home Assistant 来说很方便，因为让最终 Home Assistant 用户设置安全 Web 端点所需的 SSL 证书和 DNS 很困难。然而，Google 已弃用 OOB 流程，因为它会带来网络钓鱼风险。新用户不再允许创建新的 Desktop 身份验证凭据，现有用户的凭据自 2022 年 10 月 3 日起将不再可用。

从 `2022.6` 开始，*Web Auth* OAuth2 流程使用处理 SSL 的 *My Home Assistant* 重定向 URL。这使得 *Web Auth* 能够作为新的推荐方法接受新用户注册。
