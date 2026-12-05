import "./wiki.css"

function code() {
    return(
        <form action="/code" method="post">
        <label>
            ФИО
            <input
            type="text"
            name="fullName"
            placeholder="Иванов Иван Иванович"
            required
            />
        </label>

        <label>
            Номер участка
            <input
            type="text"
            name="plotNumber"
            placeholder="42"
            inputMode="numeric"
            pattern="[0-9]{1,4}"
            title="Только цифры, до 4 знаков"
            required
            />
        </label>

        <label>
            <input type="checkbox" name="isOwner" />
            Участок ваш
        </label>

        <button type="submit">Получить код</button>
        </form>
    )
}

export default code;