---
description: 如何将 Anova Wi-Fi 低温慢煮机集成到 Home Assistant 的说明。
ha_release: 2023.5
ha_domain: anova
---

**Anova** {% term integration %} 允许你控制具备 Wi-Fi 功能的 [Anova](https://anovaculinary.com/pages/find-your-anova-precision-cooker) 低温慢煮机。

支持的设备（已测试）：
- AN500-10 (Anova Precision Cooker)
- AN500-US00 (Anova Precision Cooker)
- AN600-10 (Anova Precision Cooker Pro)


不支持 'nano' 版本的低温慢煮机，但只要你的应用已连接到该低温慢煮机，数据就应该会更新。它们更适合使用 BLE 而不是 API 调用。

要将此平台添加到你的安装中，你需要你的 Anova 用户名和密码，并且你的账户中至少需要连接一台低温慢煮机。

{% important %}
Anova 集成**需要**通过电子邮件和密码登录。

如果你的 Anova 账户是通过 Google/Facebook/Apple 登录的，你需要切换到密码登录方式。

你可以通过 [Anova 密码重置页面](https://anovaculinary.io/ali/password-reset) 进行此操作，然后在 Anova 集成配置中输入你的新密码。
{% endimportant %}

{% include integrations/config_flow.md %}

## 传感器

- 烹饪时间 - 低温慢煮机已烹饪的时长，以秒为单位
- 模式 - 低温慢煮机的当前模式（"Idle"、"Cook"、"Low water"）。
- 状态 - 低温慢煮机的当前状态（"Preheating"、"Cooking"、"Maintaining"）。
- 目标温度 - 低温慢煮机被设定加热到的温度。
- 剩余烹饪时间 - 烹饪剩余的时长，以秒为单位。
- 加热器温度 - 加热器的当前温度。
- 双向可控硅温度 - 双向可控硅的当前温度。
- 水温 - 水的当前温度。
