---
description: 将 Pi-hole 与 Home Assistant 集成的说明。
ha_release: 0.28
ha_domain: pi_hole
---

**Pi-hole** {% term integration %} 集成允许您获取统计数据并与 [Pi-hole](https://pi-hole.net/) 系统进行交互。

{% include integrations/config_flow.md %}

在设置过程中，它会询问以下内容：

| 项目 | 描述 | 示例 |
| ---- | ----------- | ------- |
| `Host` | 您的 Pi-hole 的 IP 地址或域名。 | 192.168.1.1 |
| `Port` | 访问管理页面所使用的端口，`http` 连接通常为 `80`，`https` 连接通常为 `443`。 | 80 |
| `Location` | 管理页面的路径。Pi-hole 版本 6 API 会忽略此项。 | /admin |
| `App password or API key` | 用于向 Pi-hole 进行身份验证的凭据。有关在 Pi-hole v6 及更早版本中如何找到它的详细信息，请参见下文。 | `585a2fe...` |
| `Uses an SSL certificate` | 您的 Pi-hole 是否使用证书，`https` 连接通常为 true，`http` 为 false。 | {% icon "openmoji:check-mark" %} |
| `Verify SSL certificate` | 是否验证您的 Pi-hole 的证书。Pi-hole API 版本 5 中会忽略此项。 | {% icon "openmoji:check-mark" %} |

主机、端口和路径组合起来应该能带您进入 Pi-hole 的登录页面。使用上面的示例，即为 `http://192.168.1.1:80/admin`。

### Pi-hole v6 及更高版本


对于 Pi-hole v6 及更高版本，该集成使用应用密码。要找到它，请登录您的 Pi-hole，然后前往 **Settings** > **Web Interface/API**。将模式从 **Basic** 切换为 **Expert**，然后选择 **Configure app password**。也可以使用您的管理员登录密码代替，但不建议这样做。

对于 Pi-hole v5 及更早版本，请参见下文。


### Pi-hole v5 及更早版本

对于 v6 之前的 Pi-hole 版本，如果 Pi-hole 设置了密码保护，该集成将使用 _API token_。要找到它，请前往 **Settings** > **API**，然后选择 **Show API token**。

{% include integrations/actions.md %}

## 开关

该集成为 Pi-hole 创建一个开关，允许您开启和关闭广告拦截。

## 传感器

该集成提供九个传感器，提供有关 DNS 查询、被拦截域名和客户端的统计数据。部分传感器名称在 Pi-hole v5 和 v6 之间有所不同：

<!-- textlint-disable terminology -->

- **Ads blocked today**（v5）/ **Ads blocked**（v6）：被拦截的 DNS 查询数量。
- **Ads percentage blocked today**（v5）/ **Ads percentage blocked**（v6）：被拦截的 DNS 查询百分比。
- **Seen clients**：Pi-hole 看到的客户端总数。
- **DNS queries today**（v5）/ **DNS queries**（v6）：已处理的 DNS 查询数量。
- **Domains blocked**：拦截列表中的域名数量。
- **DNS queries cached**：从缓存中应答的 DNS 查询数量。
- **DNS queries forwarded**：转发到上游 DNS 服务器的 DNS 查询数量。
- **DNS unique clients**：唯一客户端数量（v6 中为活跃客户端）。
- **DNS unique domains**：查询过的唯一域名数量。

<!-- textlint-enable terminology -->

在 Pi-hole v5 中，带有 *today* 标签的传感器报告每日统计数据。Pi-hole v6 使用不带每日区分的计数器。
