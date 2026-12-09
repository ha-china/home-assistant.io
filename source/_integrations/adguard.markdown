---
description: 有关如何将 AdGuard Home 与 Home Assistant 集成的说明。
ha_release: 0.95
ha_domain: adguard
---

**AdGuard Home** {% term integration %} 可让你从 Home Assistant 监控和控制你的 [AdGuard Home](https://adguard.com/adguard-home/overview.html) 实例。

AdGuard Home 是一款用于拦截广告和跟踪的全网络软件。它在 DNS 层级工作，因此一旦你的设备将其用作 DNS 服务器，你网络中的每部手机、笔记本电脑、平板电脑和智能设备都会自动受到保护，无需在每台设备上安装任何东西。它会在整个网络中拦截广告、跟踪器和已知的恶意域名。

借助此集成，你可以直接在仪表盘中查看 AdGuard Home 的拦截情况，并无需打开 AdGuard Home 界面即可开启或关闭其保护功能。设想一下：访客一加入你的 Wi-Fi，更严格的过滤就会开启；孩子们做作业时，家长控制会开启；DNS 查询开始变慢时，你会收到通知。由于每项功能都可供你的自动化使用，你可以决定网络何时以及如何保护自身。

## 先决条件

在设置此集成之前，请确保你已具备：

- 已在你的网络中安装并运行 AdGuard Home
- 你的 AdGuard Home 实例的 IP 地址或主机名
- 对 AdGuard Home 的管理员访问权限

{% include integrations/config_flow.md %}

{% configuration_basic %}
主机:
  description: "你的 AdGuard Home 实例的 IP 地址或主机名。例如：`192.168.1.100` 或 `adguard.local`。"
端口:
  description: "AdGuard Home 运行的端口。Web 界面的默认端口为 `3000`。"
用户名:
  description: "你的 AdGuard Home 管理员用户名。"
密码:
  description: "你的 AdGuard Home 管理员密码。"
验证 SSL 证书:
  description: "通过 HTTPS 连接时启用 SSL 证书验证。"
{% endconfiguration_basic %}

## 支持的功能

### 传感器

此集成提供的传感器可让你深入了解 AdGuard Home 在你的网络中执行的操作：

- **DNS 查询数**：AdGuard Home 已处理的 DNS 查询总数。
- **已拦截的 DNS 查询数**：其中有多少次查询被拦截。
- **DNS 查询拦截比例**：所有查询中被拦截的占比（以百分比表示）。
- **安全浏览拦截数**：因匹配已知钓鱼网站或恶意软件网站而被拦截的请求数。
- **安全搜索强制执行次数**：在搜索引擎上强制执行安全搜索的次数。
- **家长控制拦截数**：被家长控制拦截的请求数。
- **规则数量**：当前加载的活动过滤规则总数。
- **平均处理速度**：AdGuard Home DNS 服务器的平均响应时间，以毫秒为单位。

### 开关

此集成提供用于控制 AdGuard Home 功能的开关：

- **保护**：一次性控制所有 AdGuard Home 保护的总开关。
- **过滤**：使用你的阻止列表启用 DNS 过滤。
- **安全浏览**：拦截已知的钓鱼网站和恶意软件网站。
- **家长控制**：拦截成人内容。
- **安全搜索**：在搜索引擎上强制执行安全搜索。
- **查询日志**：记录 DNS 查询，AdGuard Home 需要这些记录来生成统计数据。
- **DHCP 服务器**：开启或关闭内置 DHCP 服务器。此开关仅在支持 DHCP 的 AdGuard Home 安装中可用。

这些开关可实现强大的自动化。例如，你可以在上学时段自动启用家长控制，或在特定时间段内停用广告拦截。

**保护**开关充当总控。关闭后，无论各个开关的状态如何，它都会绕过 AdGuard Home 的所有保护。

如果只想暂时关闭保护，请使用[暂停保护](/home-assistant/actions/adguard.pause_protection/)动作。当设置的时长结束后，AdGuard Home 会自行重新开启保护。

{% important %}
关闭**查询日志**会停止所有传感器更新。AdGuard Home 需要查询日志记录才能提供统计数据。
{% endimportant %}

### 更新

此集成提供一个 {% term update %} 实体，用于检查并安装 AdGuard Home 软件更新。

{% note %}
对于基于 Docker 的 AdGuard Home 安装，不提供用于 AdGuard Home 软件的更新实体。如果你已在 {% term "Home Assistant Operating System" %} 上安装了[适用于 Home Assistant 的 AdGuard Home 应用](https://github.com/hassio-addons/addon-adguard-home)（原名为 AdGuard Home 附加组件），Home Assistant 会为适用于 Home Assistant 的 AdGuard Home 应用提供一个更新实体。
{% endnote %}

{% include integrations/actions.md %}

## 示例

### 在工作时间屏蔽社交媒体

此自动化会在工作时间内屏蔽社交媒体网站：

```yaml
automation:
  - alias: "Block social media during work"
    triggers:
      - trigger: time
        at: "09:00:00"
    actions:
      - action: adguard.add_url
        data:
          name: "Social media blocklist"
          url: "https://raw.githubusercontent.com/example/social-media-blocklist/main/list.txt"
      - action: adguard.refresh

  - alias: "Unblock social media after work"
    triggers:
      - trigger: time
        at: "17:00:00"
    actions:
      - action: adguard.remove_url
        data:
          url: "https://raw.githubusercontent.com/example/social-media-blocklist/main/list.txt"
```

### 有访客到来时启用严格过滤

当访客连接到你的网络时，自动启用所有保护功能：

```yaml
automation:
  - alias: "Enable strict filtering for guests"
    triggers:
      - trigger: state
        entity_id: group.guest_devices
        from: "not_home"
        to: "home"
    actions:
      - action: switch.turn_on
        target:
          entity_id:
            - switch.adguard_parental_control
            - switch.adguard_safe_browsing
            - switch.adguard_safe_search
```

### 监控 DNS 性能

如果 DNS 响应时间超过阈值，则发送通知：


```yaml
automation:
  - alias: "Alert on slow DNS"
    triggers:
      - trigger: numeric_state
        entity_id: sensor.adguard_average_processing_speed
        above: 50
    actions:
      - action: notify.send_message
        target:
          entity_id: notify.my_device
        data:
          title: "DNS Performance Alert"
          message: "AdGuard DNS response time is {{ states('sensor.adguard_average_processing_speed') }}ms"
```


## 数据更新

AdGuard Home 集成每 10 秒轮询一次更新，以提供近乎实时的统计数据，并确保开关状态保持同步。

## 已知限制

AdGuard Home 仅过滤将其用作 DNS 服务器的设备。使用移动数据的设备、通过 VPN 连接的设备，或设置为使用其他 DNS 服务器的设备会完全绕过 AdGuard Home。对于这些设备，你的阻止列表、家长控制和安全浏览设置不会生效。

## 故障排除

### 集成无法连接

#### 症状：“无法连接到 AdGuard Home”

设置集成时，你会收到连接错误。

##### 解决方法

1. 验证 AdGuard Home 正在运行：

   - 访问位于 `http://YOUR_IP:3000` 的 AdGuard Home Web 界面。
   - 在你的服务器上检查服务状态。

2. 检查网络连接：

   - 确保 Home Assistant 可以访问 AdGuard Home 实例。
   - 验证没有防火墙规则阻止端口 3000。

3. 确认凭据：
   - 通过 AdGuard Home Web 界面测试登录。
   - 确保你使用的是管理员凭据。

### 传感器显示为不可用

如果传感器显示为不可用：

1. 检查**查询日志**开关是否已启用。
2. 验证 AdGuard Home 正在处理 DNS 查询。
3. 确保至少有一台设备将 AdGuard Home 用作 DNS 服务器。

### 动作失败并显示“未找到过滤器 URL”

当你尝试启用、停用或移除不存在的过滤器 URL 时，会出现此错误。请在 AdGuard Home Web 界面中的 **过滤器** > **DNS 阻止列表** 下验证确切的 URL。

## 移除集成

此集成遵循标准的集成移除流程。移除后，你的 AdGuard Home 实例会继续以其当前配置运行。

{% include integrations/remove_device_service.md %}
