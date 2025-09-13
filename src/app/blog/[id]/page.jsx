import React from 'react'

export default function blogDetails({ params }) {
    return (
        <div>
            <div>
                <p>Id: {params.id}</p>
            </div>
        </div>
    )
}
