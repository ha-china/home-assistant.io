---
description: 将您的 Shark IQ 扫地机器人与 Home Assistant 集成。
ha_release: 0.115
ha_domain: sharkiq
---

**Shark IQ** {% term integration %} 允许您控制您的 [Shark IQ](https://www.sharkclean.com/vacuums/robot-vacuums/) 扫地机器人。

{% include integrations/config_flow.md %}

{% include integrations/actions.md %}

目前支持的 [Vacuum](/home-assistant/integrations/vacuum/)（吸尘器）动作有：

- `vacuum.start`
- `vacuum.pause`
- `vacuum.stop`
- `vacuum.return_to_base`
- `vacuum.locate`
- `vacuum.set_fan_speed`

## 故障排除

### 集成频繁断开连接

如果该集成频繁断开连接，并且您运行了像 [Pi-hole](https://pi-hole.net/) 或 [AdGuard](https://adguard.com) 这样的广告拦截器，请将 `ads-field.aylanetworks.com` 添加到允许列表中。连接需要此域名，由于子域名中包含 `ads`，它可能会被自动拦截。

如果 `pause` 对您不起作用，则说明您的扫地机器人不支持该功能。`stop` 动作可以提供类似的功能。
