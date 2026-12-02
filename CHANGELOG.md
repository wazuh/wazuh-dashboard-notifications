## [v5.0.0]

### Added

| Issue | Comment |
| ----- | ------- |
| [#6](https://github.com/wazuh/wazuh-dashboard-notifications/issues/6) | Added Active responses app |
| [#9436](https://github.com/wazuh/wazuh-dashboard-plugins/issues/9436) | Added "Send findings to this channel" to the channel details page and to the channel created message |
| [#9450](https://github.com/wazuh/wazuh-dashboard-plugins/issues/9450) | Added a line to the Channels page that says what a channel is for and links to Create monitor, a tooltip on "Muted", and a link to the Notifications docs in the Help menu |

### Changed

| Issue | Comment |
| ----- | ------- |
| [#3](https://github.com/wazuh/wazuh-dashboard-notifications/issues/3) | Changed category in the side menu to `Explore` |
| [wazuh-dashboard#1779](https://github.com/wazuh/wazuh-dashboard/issues/1779) | Changed the Node.js version used for development and CI from `22.22.0` to `22.23.4` |
| [wazuh-dashboard#1816](https://github.com/wazuh/wazuh-dashboard/issues/1816) | Aligned dependency versions with 4.x |

### Fixed

| Issue | Comment |
| ----- | ------- |
| [#169](https://github.com/wazuh/wazuh-dashboard-notifications/issues/169) | Fixed the error of a failed test message, which showed the raw response instead of the reason, and explained how to allow a host blocked by the deny list |
| [#177](https://github.com/wazuh/wazuh-dashboard-notifications/issues/177) | Fixed the help of the Extra arguments field of an active response, which said the value is passed to the executable, and explained that the script reads it from `wazuh.active_response.extra_arguments` of the JSON message on STDIN |

## Prior versions

