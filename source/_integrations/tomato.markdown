---
description: 将 Tomato 路由器集成到 Home Assistant 的说明。
ha_release: pre 0.7
ha_domain: tomato
---

**Tomato** {% term integration %} 集成可用于追踪连接到运行 [Tomato](https://tomato.groov.pl/) 固件的无线路由器的设备。

由于 Tomato API 的限制，此集成只能追踪无线设备。

此集成已确认可与 [FreshTomato](https://freshtomato.org) 2020.8 正常工作，也可能适用于 [AdvancedTomato](https://advancedtomato.com/)。

## 设置

该集成需要一个额外的配置变量 `http_id`。该值可以通过登录 Tomato 管理界面，并在页面源代码中搜索 `http_id` 来获取。

## 配置

要在您的安装中使用此设备追踪器，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: tomato
    host: YOUR_ROUTER_IP_ADDRESS
    username: YOUR_ADMIN_USERNAME
    password:  YOUR_ADMIN_PASSWORD
    http_id: YOUR_HTTP_ID
```

{% configuration %}
host:
  description: "路由器的 IP 地址或主机名，例如 `192.168.1.1` 或 `rt-ac68u`。"
  required: true
  type: string
port:
  description: "路由器的端口号，例如 `443`。"
  required: false
  type: integer
  default: 80/443 (automatically detected)
ssl:
  description: "是否通过 `https` 连接。"
  required: false
  type: boolean
  default: false
verify_ssl:
  description: "如果需要关闭 HTTPS 资源的 SSL 验证（例如自签名证书等），此项可以取布尔值 `false` 或 `true`，也可以传入设备上一个可用于验证的证书路径，例如 `/mnt/NAS/router_cert.pem`。"
  required: false
  type: [string, boolean]
  default: true
username:
  description: "具有管理员权限的用户名，通常为 *admin*。"
  required: true
  type: string
password:
  description: "您所提供管理员账户的密码。"
  required: true
  type: string
http_id:
  description: "`http_id` 的值。"
  required: true
  type: string
{% endconfiguration %}

有关如何配置要追踪的人员的说明，请参阅[设备追踪器集成页面](/home-assistant/integrations/device_tracker/)。

## SSL 证书

可以使用以下（或类似）命令获取路由器的 SSL 证书：

```bash
openssl s_client -showcerts -connect 172.10.10.1:443 </dev/null 2>/dev/null | openssl x509 -outform PEM > router_cert.pem
```
