import config from "@/config";

export function getMotor(link: string) {
    fetch(config.connection.http + link);
}

export function postMotor(link: string, payload: any) {
    fetch(config.connection.http + link, { method: 'post', body: JSON.stringify(payload), headers: { 'Content-Type': 'application/json' } })
}