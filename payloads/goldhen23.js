function goldhen23_failed(message)
{
	localStorage.Fail--;
	document.getElementById("progress").innerHTML=message;
}

function goldhen23()
{
	var xhr = new XMLHttpRequest();
	var binary = false;
	xhr.open("GET", "payloads/goldhen.bin", true);
	try {
		xhr.responseType = "arraybuffer";
		binary = (xhr.responseType === "arraybuffer");
	} catch (e) {
		binary = false;
	}
	if (!binary) {
		xhr.overrideMimeType("text/plain; charset=x-user-defined");
	}
	xhr.onload = function(){
		if ((xhr.status < 200 || xhr.status >= 300) && xhr.status !== 0) {
			goldhen23_failed("GoldHEN 2.3 load error: HTTP " + xhr.status);
			return;
		}
		try {
			var payload;
			if (binary && xhr.response) {
				payload = new Uint8Array(xhr.response);
			} else {
				var text = xhr.responseText;
				payload = new Uint8Array(text.length);
				for (var i = 0; i < text.length; i++) {
					payload[i] = text.charCodeAt(i) & 0xff;
				}
			}
			if (payload.length === 0) {
				throw new Error("empty payload");
			}
			window.mira_blob_2_len = payload.length;
			window.mira_blob_2 = malloc(window.mira_blob_2_len);
			write_mem(window.mira_blob_2, payload);
			loader();
			payload_finished("goldhen23");
		} catch (e) {
			goldhen23_failed("GoldHEN 2.3 load error: " + e.message);
		}
	};
	xhr.onerror = function(){
		goldhen23_failed("GoldHEN 2.3 load error: cannot load payloads/goldhen.bin");
	};
	try {
		xhr.send();
	} catch (e) {
		goldhen23_failed("GoldHEN 2.3 load error: " + e.message);
	}
}
