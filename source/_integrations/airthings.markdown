---
description: 将 Airthings 集成到 Home Assistant 的说明。
ha_release: '2021.10'
ha_domain: airthings
---

将 Airthings 传感器集成到 Home Assistant 中。

[Airthings](https://www.airthings.com/) 提供多种用于测量空气质量的传感器，尤其专注于氡气传感器。

虽然此集成在没有 Airthings SmartLink 网关的情况下也能工作，但使用网关可以为您的传感器数据提供实时更新。如果没有网关，您需要依靠 Airthings 移动应用通过蓝牙同步数据并上传到云端。

需要 Airthings 硬件和有效的 Airthings Dashboard 登录凭据。

## 前提条件

Airthings API 设置（用于获取 Home Assistant Airthings 集成所需的 ID 和 Secret）。

1. 在[这里](https://dashboard.airthings.com/integrations/api-integration)登录以查找您的凭据。
2. 从左侧边栏选择 [Integrations](https://dashboard.airthings.com/integrations/api-integration)。
3. 点击"Request API Client"以设置 API 连接。
4. 为您的 API 连接命名（例如"Home Assistant"）。注意：名称字段有字符数限制，过长的名称将被截断。
5. 为该连接填写准确的描述。
6. 选择一个资源范围（Resource Scope）。
7. 选择访问类型（Access Type），例如 Confidential。
8. 选择一种流程类型（Flow Type）。
9. 将启用设置为"on"。
10. 保存设置。

保存设置后，系统将显示生成的 ID 和 Secret。

现在可以使用刚生成的 ID 和 Secret 激活 Airthings 集成了。

{% include integrations/config_flow.md %}

## 故障排除


### 氡气传感器不显示
 
最初，氡气传感器可能不会被 Airthings API 发布（在设备启动时，该值被视为"未知"），因此对于新设备，您可能需要等待氡气传感器出现。
