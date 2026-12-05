---
description: 关于如何使用 Google Maps Location Sharing 在 Home Assistant 中跟踪设备的说明。
ha_release: 0.67
ha_domain: google_maps
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Google Maps** {% term integration %} 集成允许你通过 [Google Maps Location Sharing](https://myaccount.google.com/locationsharing) 的非官方 API 检测在位情况。

## 设置

你需要两个 Google 账户。账户 A 是需要设置为与账户 B 共享其位置的账户。账户 B 用于获取你设备的位置，并将连接到此集成。

1. 首先，你必须在手机上通过 Google Maps 应用设置账户 A 的位置共享。将你的位置共享给账户 B。你可以在[这里](https://support.google.com/accounts?p=location_sharing)找到更多信息。
2. 接下来，你需要在登录账户 B 的情况下从 Google 获取有效的 cookie。在装有 Firefox 或 Chrome 的电脑上，使用账户 B 的凭据登录 [Google Maps](https://www.google.com/maps)。请确保使用 `.com` 顶级域名（例如 maps.google.com），否则 cookie 将无法提供有效的会话。在你完成身份验证后，你可以使用 Firefox 的 [Export cookies](https://addons.mozilla.org/en-US/firefox/addon/export-cookies-txt/?src=search)（请确保未勾选 "Prefix HttpOnly cookies"）或 Chrome/Chromium 的 [get_cookies.txt locally](https://chrome.google.com/webstore/detail/get-cookiestxt-locally/cclelndahbckbenkjhflpdbgdldlbecc) 来获取 cookie。
3. 将 cookie 文件保存到你的 Home Assistant 配置目录中，文件名为：`.google_maps_location_sharing.cookies.` 加上新 Google 账户（账户 B）的用户名的 slug 化形式。
   - 例如：如果你的电子邮件地址是 `location.tracker@gmail.com`，则文件名应为：`.google_maps_location_sharing.cookies.location_tracker_gmail_com`。

### 针对现有位置共享用户的说明

如果你已经有其他人向你现有的账户 A 共享其位置，并且你不希望请他们也向新的账户 B 共享位置，只需重复上述步骤，为账户 A 从 Google 获取一个有效的 cookie。然后将两个账户都添加到设备跟踪器配置中（不要忘记包含多个 cookie 文件，每个添加到此集成的账户各一个）。

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: google_maps
    username: "ACCOUNT_A_EMAIL"
  - platform: google_maps
    username: "ACCOUNT_B_EMAIL"
```

{% note %}
如果使用多个账户，你的设备可能会出现两次。但是，从账户 A 返回的参数将不包含 `battery_level` 或 `entity_picture` 的值。这些参数将出现在来自账户 B 的设备跟踪器实体中。因此，请忽略缺少这些参数的设备跟踪器实体。
{% endnote %}

## 配置

要在 Home Assistant 中集成 Google Maps Location Sharing，请将以下部分添加到你的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: google_maps
    username: "YOUR_EMAIL"
```

启用并重启设备后，通过此集成发现的设备将列在配置目录中的 `known_devices.yaml` 文件中。

它们将以类似 `google_maps_<numeric_id>` 的标识符创建。为了能够正确跟踪实体，你必须将 `track` 属性设置为 `true`。

{% configuration %}
username:
  description: 有权访问你共享位置的 Google 账户的电子邮件地址。
  required: true
  type: string
max_gps_accuracy:
   description: 有时 Google Maps 会报告精度非常低（几公里）的 GPS 位置。这可能会触发错误的地理围栏判定。使用此参数，你可以过滤这些错误的 GPS 报告。该数字的单位为米。例如，如果你设置为 200，则只有精度低于 200 的 GPS 报告才会被纳入考虑 - 如果未指定，默认为 100 公里。
   required: false
   type: float
scan_interval:
  description: 检查位置更新的频率（以秒为单位）。
  required: false
  default: 60
  type: integer
{% endconfiguration %}

{% note %}
从 0.97 版本开始，配置中不再需要 Google 密码。从早期版本升级过来的用户只需从其配置文件中删除密码条目（用户名仍然需要），然后重启 Home Assistant。之前生成的 cookie 文件应该仍然有效，并允许跟踪器在 cookie 失效之前继续正常运行。
{% endnote %}
