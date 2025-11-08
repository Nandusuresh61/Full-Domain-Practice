export default function KeyProp() {

    const fruits = ['apple', 'orange', 'pineapple', 'mango']

    return (
        <>
            <ul>
            {
                fruits.map((fruit, index) => (
                    <li key={index}>{fruit}</li>
                ))
            }
            </ul>

        </>
    )
}