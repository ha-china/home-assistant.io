---
description: 在 Home Assistant 中设置 Smappee 的说明。
ha_release: 0.64
ha_domain: smappee
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Smappee** {% term integration %} 集成允许用户通过[官方云 API](https://smappee.atlassian.net/wiki/spaces/DEVAPI/overview) 或有限的本地选项，将他们的 Smappee 监视器、Smappee Comfort Plug 和 Smappee Switch 集成到 Home Assistant 中。

## Smappee 监视器

下表总结了针对每种 Smappee 监视器类型，在 Home Assistant 中启动 Smappee 集成的可用选项。

| 监视器类型            | 本地发现 | 云 API |
| --------------------- | --------------- | --------- |
| Smappee Energy        | 是             | 是       |
| Smappee Solar         | 是             | 是       |
| Smappee Plus          | 是             | 是       |
| Smappee Pro           | 是             | 是       |
| Smappee Genius        | 是             | 是       |
| Smappee Connect       | 否              | 是       |
| Smappee Wi-Fi Connect | 否              | 是       |
| Smappee P1/S1 module  | 否              | 是       |

## 本地发现

在大多数情况下，Smappee Energy、Solar、Plus、Pro 和 Genius 监视器会被 Home Assistant 通过网络扫描自动发现。
这些自动发现的 Smappee 设备会列在集成页面上，无需任何额外详细信息即可进行配置。
这只会为你提供数量有限的实体。
如果你的家庭网络不支持 mDNS，你仍然可以通过选择 LOCAL 选项并在配置流程中输入 Smappee 监视器的 IP 地址来手动启动 Smappee 集成。

技术说明：Smappee 设备的自动发现要求其 mDNS 名称和密码保持出厂默认值。这些值通常可以在设备专家网页门户（本地地址为 http://[IP-Address]/smappee.html）上访问。如果你更改了 mDNS 名称，它通常是 "Smappee[serialnumber]"。

### 传感器
系统会为当前有功功率使用量添加一个传感器实体。如果有太阳能发电，还会添加一个有功发电功率实体。

Smappee Genius 设备还会为每个已配置的负载（子电表）提供无功功率、每相电压以及当前有功功率的实体。

### 开关

系统会为每个 Smappee Switch 和 Smappee Comfort Plug 创建开关实体。


## 云 API 配置

要使用 Smappee 云集成，你需要一个个人 `client_id` 和 `client_secret`，并将它们添加到你的 {% term "`configuration.yaml`" %} 文件中。对于个人使用，访问该 API 是免费的，可以通过联系 [support@smappee.com](mailto:support@smappee.com) 获取凭据。对于商业用途，则基于周期性收费，可以通过联系 [info@smappee.com](mailto:info@smappee.com) 获取凭据。
有关 API 使用的任何信息，请参阅 [Smappee API 空间](https://smappee.atlassian.net/wiki/spaces/DEVAPI/overview)。

```yaml
# Example configuration.yaml entry
smappee:
  client_id: YOUR_CLIENT_ID
  client_secret: YOUR_CLIENT_SECRET
```

Home Assistant 重启后，前往 **设置** > **设备与服务**，并选择 Smappee 集成。你将被重定向到登录页面，并可以选择你想在 Home Assistant 中使用的位置。

使用 Smappee 云集成可以让你从本地网络之外访问你的 Smappee 监视器和其他共享设备。此外，还会有多个（二进制）传感器实体可用。

### 传感器

系统会为当前有功功率使用量、
常载有功功率、今日总消耗量、
当前小时总消耗量、最近 5 分钟总消耗量
以及今日常载（待机）消耗量添加传感器实体。如果有太阳能发电，还会添加有功发电功率、今日太阳能总发电量
以及当前小时太阳能发电量的实体。

Smappee Pro、Plus、Genius 和 Connect 设备会为每个已配置的负载（子电表）创建当前有功功率实体。

如果同时安装了 Smappee 燃气表和/或水表，则会提供一个显示今日消耗量的实体。

此外，Smappee、Genius 和 Connect 设备还会提供线电压和相电压（针对每一相）的实体。

### 开关

系统会为每个 Smappee Switch、Smappee Comfort Plug 和 Smappee Output 模块创建开关实体。

### 二进制传感器

对于每个发现的 NILM 电器，都会添加一个二进制传感器，用于显示该电器的当前状态。

{% configuration %}
client_id:
  description: 你的 Smappee API 客户端 ID。
  required: true
  type: string
client_secret:
  description: 你的 Smappee API 客户端密钥。
  required: true
  type: string
{% endconfiguration %}
