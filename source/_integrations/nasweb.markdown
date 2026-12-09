---
description: 集成 NASweb 设备
ha_release: '2024.12'
ha_domain: nasweb
---

**NASweb** {% term integration %} 将该设备的智能家居功能引入 **Home Assistant**，将其转换为用户可以监控、控制并纳入 {% term scripts %} 和 {% term automations %} 的 {% term entities %}。

NASweb 结合了控制面板的功能和楼宇自动化管理能力。该设备监控来自传感器和可编程开关的信息流，并存储设置、定义和已配置的动作。[更多信息。](https://www.chomtech.pl/produkt/naswebio-multisystemowy-sterownik-automatyki-budynkowej/)

  ![NASweb 智能家居功能图](/home-assistant/images/integrations/nasweb/nasweb_scheme.png)

## 前提条件

在将 NASweb 集成添加到 Home Assistant 之前，您需要创建一个有权访问 NASweb API 的用户。

要创建一个有权访问 NASweb API 的 NASweb 用户，请按照以下步骤操作：

1. 要登录设备的 **NASweb** 页面，请在本地网络中输入设备 IP：
   - `https://<Device IP address>/nasweb`（例如：`https://192.168.117.230/nasweb`）
2. 在右上角，选择您的用户，然后在弹出窗口中选择 **Administrators**。
    ![设备仪表盘](/home-assistant/images/integrations/nasweb/dashboard.png)
3. 找到您希望从 Home Assistant 访问 NASweb API 的用户。选择 **Edit**。
    - `admin` 用户不能用于此目的。请选择其他用户。
    ![设备管理员](/home-assistant/images/integrations/nasweb/users.png)
4. 在左侧的 **Modules** 列中，找到 **API** 模块。
5. 点击 **API** 模块，将其移动到右侧列（`1`），该列列出了为此用户启用的模块。
    - 要保存更改，请选择 **Apply**（`2`）。
    ![管理员用户详情](/home-assistant/images/integrations/nasweb/modules.png)

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: NASweb 设备地址

User:
  description: 已启用 API 模块的用户登录名

Password:
  description: 已启用 API 模块的用户密码

{% endconfiguration_basic %}
