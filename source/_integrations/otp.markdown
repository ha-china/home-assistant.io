---
description: 关于如何将一次性密码（OTP）传感器添加到 Home Assistant 的说明。
ha_release: 0.49
ha_domain: otp
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**一次性密码（One-Time Password, OTP）**{% term integration %}集成根据 [RFC6238](https://tools.ietf.org/html/rfc6238) 生成一次性密码，与大多数现有的 OTP 生成器兼容，包括 Google Authenticator。在构建自定义安全方案并希望使用每 30 秒变化一次的“滚动码”时，可以使用此集成。

{% include integrations/config_flow.md %}

## 生成令牌

为新传感器生成 `token` 的一种简单方法是在 Home Assistant 虚拟环境中运行以下 Python 代码片段：

```shell
$ pip3 install pyotp
$ python3 -c 'import pyotp; print("Token:", pyotp.random_base32())'
Token: IHEDPEBEVA2WVHB7
```

在 Docker 容器中运行：

```shell
$ docker exec -it home-assistant python -c 'import pyotp; print("Token:", pyotp.random_base32())'
Token: IHEDPEBEVA2WVHB7
```

将令牌复制并粘贴到你的 Home Assistant 配置中，并将其添加到你的 OTP 生成器中。确认两者生成相同的代码。

{% important %}
Home Assistant 实例和 OTP 生成器设备（例如你的手机）上的系统时钟都必须准确，这一点至关重要。否则，生成的代码将无法匹配！在提交问题之前，请确保 NTP 正在运行并正确同步时间。
{% endimportant %}
